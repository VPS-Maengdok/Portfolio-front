import { ServiceOffer } from '@/types/api/serviceOffer.type';
import { ApiResult, serverGet } from '../serverApi';

export function getServiceOffers(
  locale: string,
): Promise<ApiResult<ServiceOffer[]>> {
  return serverGet<ServiceOffer[]>('/service-offer/', {
    expect: 'array',
    query: { locale },
    tags: ['service-offers'],
  });
}
