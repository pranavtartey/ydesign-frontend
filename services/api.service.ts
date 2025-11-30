import { AxiosError, AxiosRequestConfig } from 'axios';

import { api, publicApi } from '@/config/axios-instance';
import { toast } from 'sonner';
import { ROUTES } from '@/constants/routes';
import { RESPONSE_MESSAGE_TYPE } from '@/constants/enums';
import { clearAuthToken, clearRefreshToken } from '@/store/local-storage/local-storage';

type HttpMethod = 'get' | 'post' | 'put' | 'delete' | 'patch';

const handleRequest = async <TResponse, TRequest>(
  method: HttpMethod,
  url: string,
  config: AxiosRequestConfig = {},
  body?: TRequest,
  isPublic = false,
): Promise<TResponse> => {
  try {
    const apiConfig = {
      method,
      url,
      data: body,
      ...config,
    };
    const response = isPublic
      ? await publicApi(apiConfig)
      : await api(apiConfig);

    return response.data;
  } catch (exception) {
    if (exception instanceof AxiosError) {
      const dataObject = exception.response?.data;
      if (exception?.response?.status === 401) {
        clearAuthToken();
        clearRefreshToken();
        window.location.href = ROUTES.LOGIN.url;
      }

      if (dataObject?.message?.type === RESPONSE_MESSAGE_TYPE.GENERAL) {
        toast.error(
          typeof dataObject?.message?.messages?.[0] === 'string'
            ? dataObject.message.messages[0]
            : 'Unknown error occurred',
        );
      }

      throw dataObject;
    } else {
      toast.error(
        exception instanceof Error
          ? exception.message
          : 'Unknown error occurred',
      );
      throw exception;
    }
  }
};

export default handleRequest;
