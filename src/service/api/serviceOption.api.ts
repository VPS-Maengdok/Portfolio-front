import {
  ServiceOption,
  ServiceOptionKind,
} from '@/types/api/serviceOption.type';
import { ApiResult, serverGet } from '../serverApi';

export function getServiceOptions(
  locale: string,
  kind?: ServiceOptionKind,
): Promise<ApiResult<ServiceOption[]>> {
  return serverGet<ServiceOption[]>('/service-option/', {
    expect: 'array',
    query: { locale, kind },
    tags: ['service-options'],
  });
}
