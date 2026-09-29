import { BaseEntityModel } from './base.entity';
import { EnterpriseEntity } from './enterprise.entity';
import { UserEntity } from './user.entity';
export declare class EnterprisePersonEntity extends BaseEntityModel {
    enterpriseId: string;
    tycPersonId: null | string;
    name: string;
    position: string;
    personType: null | string;
    isLegalPerson: number;
    phone: null | string;
    email: null | string;
    accountUserId: null | string;
    source: null | string;
    extraJson: null | string;
    enterprise: EnterpriseEntity;
    accountUser?: UserEntity | null;
}
