import axios, { CanceledError, isAxiosError } from 'axios';
import { useEffect, useMemo, useReducer, useRef } from 'react';

import { wait } from '@/utils/util';

import type { AxiosResponse, Method } from 'axios';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL;

type QueryParams = Record<string, string | number | boolean | null | undefined>;

// クエリパラメータ生成
const buildQueryStrings = (params: QueryParams | undefined) => {
  if (!params) return '';

  return (
    Object.entries(params)
      // null または undefined または 空文字列を除外
      .filter(([, value]) => value !== null && value !== undefined && String(value).trim() !== '')

      // 値を文字列に変換
      .map(([key, value]) => [key, String(value)] as const)

      // キーをアルファベット順にソート（同じパラメータでも順番が変わるとキャッシュが効かないため）
      .sort(([a], [b]) => a.localeCompare(b))

      // URLエンコード
      .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)

      // &でクエリを結合
      .join('&')
  );
};

const isAbortError = (error: unknown): error is DOMException =>
  error instanceof DOMException && error.name === 'AbortError';

const extractApiErrorMessage = (error: unknown) => {
  // APIが返した業務エラー文言を抽出し、なければundefined
  if (!isAxiosError(error)) return undefined;

  const data: unknown = error.response?.data;
  if (!data || typeof data !== 'object') return undefined;

  if ('errorMessage' in data && typeof data.errorMessage === 'string') {
    return (data as { errorMessage?: string }).errorMessage;
  }

  return undefined;
};

type UseRestQueryOptions = {
  path: string;
  params?: Record<string, string | number | boolean | null | undefined>;
  method?: Method;
  body?: unknown;
  enabled?: boolean;
  headers?: Record<string, string | undefined>;
  requestKey?: string | number | boolean | null;
  defaultErrorMessage?: string;
};

type UseRestQueryState<T> = {
  data: T | null;
  isLoading: boolean;
  error: string | null;
  statusCode: number | null;
  requestCompletedCount: number;
};

type UseRestQueryAction<T> =
  | { type: 'disable' }
  | { type: 'start' }
  | { type: 'success'; data: T; statusCode: number }
  | { type: 'failure'; error: string; statusCode: number | null }
  | { type: 'finish' };

const createInitialState = <T>(enabled: boolean): UseRestQueryState<T> => ({
  data: null,
  isLoading: enabled,
  error: null,
  statusCode: null,
  requestCompletedCount: 0
});

const useRestQueryReducer = <T>(state: UseRestQueryState<T>, action: UseRestQueryAction<T>): UseRestQueryState<T> => {
  switch (action.type) {
    case 'disable':
      return { ...state, isLoading: false };
    case 'start':
      return {
        ...state,
        isLoading: true,
        error: null,
        statusCode: null
      };
    case 'success':
      return {
        ...state,
        data: action.data,
        statusCode: action.statusCode,
        requestCompletedCount: state.requestCompletedCount + 1
      };
    case 'failure':
      return {
        ...state,
        data: null,
        error: action.error,
        statusCode: action.statusCode,
        requestCompletedCount: state.requestCompletedCount + 1
      };
    case 'finish':
      return { ...state, isLoading: false };
  }
};

/**
 * REST API 呼び出し
 */
export const useRestAPI = <T = unknown>(options: UseRestQueryOptions): UseRestQueryState<T> => {
  const {
    path,
    params,
    method = 'GET',
    body,
    enabled = true,
    headers,
    requestKey,
    defaultErrorMessage = 'データの取得に失敗しました'
  } = options;

  const [state, dispatch] = useReducer(useRestQueryReducer<T>, enabled, createInitialState<T>);

  const requestIdRef = useRef(0);
  const initialized = useRef(true);
  const queryString = useMemo(() => buildQueryStrings(params), [params]);
  const serializedHeaders = useMemo(() => JSON.stringify(headers ?? {}), [headers]);
  const normalizedHeaders = useMemo(
    () => JSON.parse(serializedHeaders) as Record<string, string | undefined>,
    [serializedHeaders]
  );

  useEffect(() => {
    // enabledフラグがtrueのタイミングでリクエストを発火
    if (!enabled) {
      dispatch({ type: 'disable' });
      return;
    }

    const currentRequestId = requestIdRef.current + 1;
    requestIdRef.current = currentRequestId;
    dispatch({ type: 'start' });

    const controller = new AbortController();

    const firstRun = initialized.current;
    initialized.current = false;

    const fetchData = async () => {
      try {
        // クエリとボディから最終的なURL/ヘッダーを構築
        const url = queryString ? `${API_BASE}/${path}?${queryString}` : `${API_BASE}/${path}`;
        const shouldAddJsonHeader = method !== 'GET' && body !== undefined && !(body instanceof FormData);
        const computedHeaders: Record<string, string | undefined> = shouldAddJsonHeader
          ? {
              'Content-Type': 'application/json',
              ...normalizedHeaders
            }
          : { ...normalizedHeaders };
        const response = await axios.request<T, AxiosResponse<T>>({
          url,
          method,
          data: method === 'GET' ? undefined : body,
          signal: controller.signal,
          headers: computedHeaders,
          withCredentials: true
        });

        const json = response.data;
        if (requestIdRef.current !== currentRequestId) return;

        dispatch({
          type: 'success',
          data: json,
          statusCode: response.status
        });
      } catch (err) {
        if (isAbortError(err) || err instanceof CanceledError) return;
        console.error(err);
        if (requestIdRef.current !== currentRequestId) return;

        // API固有のエラーメッセージがあれば採用し、なければ共通文言を返す
        const apiMessage = extractApiErrorMessage(err);
        dispatch({
          type: 'failure',
          error: apiMessage ?? defaultErrorMessage,
          statusCode: isAxiosError(err) ? (err.response?.status ?? null) : null
        });
      } finally {
        if (requestIdRef.current === currentRequestId) {
          void wait(500).then(() => {
            dispatch({ type: 'finish' });
          });
        }
      }
    };

    void fetchData();

    return () => {
      if (!firstRun) {
        controller.abort();
      }
    };
  }, [body, defaultErrorMessage, enabled, method, normalizedHeaders, path, queryString, requestKey, serializedHeaders]);

  return state;
};

export { API_BASE };
