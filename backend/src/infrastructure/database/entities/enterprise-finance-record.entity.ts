import { Column, Entity, Index } from 'typeorm';

import { BaseEntityModel } from './base.entity';

@Entity('biz_enterprise_finance_record')
@Index(['enterpriseId', 'recordType', 'status'])
export class EnterpriseFinanceRecordEntity extends BaseEntityModel {
  @Column({ name: 'enterprise_id', type: 'bigint' })
  enterpriseId!: string;

  @Column({ name: 'record_type', type: 'varchar', length: 32 })
  recordType!: string;

  @Column({ type: 'varchar', length: 16, nullable: true })
  year!: null | string;

  @Column({ type: 'int', nullable: true })
  q!: null | number;

  @Column({ type: 'varchar', length: 64, nullable: true })
  xxsr!: null | string;

  @Column({ type: 'varchar', length: 64, nullable: true })
  zxc!: null | string;

  @Column({ name: 'net_assets', type: 'varchar', length: 64, nullable: true })
  netAssets!: null | string;

  @Column({ type: 'varchar', length: 64, nullable: true })
  yffy!: null | string;

  @Column({ name: 'total_revenue', type: 'varchar', length: 64, nullable: true })
  totalRevenue!: null | string;

  @Column({
    name: 'main_business_income',
    type: 'varchar',
    length: 64,
    nullable: true,
  })
  mainBusinessIncome!: null | string;

  @Column({ name: 'high_tech_income', type: 'varchar', length: 64, nullable: true })
  highTechIncome!: null | string;

  @Column({ type: 'varchar', length: 64, nullable: true })
  fz!: null | string;

  @Column({ type: 'varchar', length: 64, nullable: true })
  fzl!: null | string;

  @Column({ name: 'lr_total', type: 'varchar', length: 64, nullable: true })
  lrTotal!: null | string;

  @Column({ name: 'net_profit', type: 'varchar', length: 64, nullable: true })
  netProfit!: null | string;

  @Column({
    name: 'rd_personnel_cost',
    type: 'varchar',
    length: 64,
    nullable: true,
  })
  rdPersonnelCost!: null | string;

  @Column({ name: 'rd_direct_input', type: 'varchar', length: 64, nullable: true })
  rdDirectInput!: null | string;

  @Column({
    name: 'rd_depreciation',
    type: 'varchar',
    length: 64,
    nullable: true,
  })
  rdDepreciation!: null | string;

  @Column({
    name: 'rd_intangible_amortization',
    type: 'varchar',
    length: 64,
    nullable: true,
  })
  rdIntangibleAmortization!: null | string;

  @Column({ name: 'rd_design_fee', type: 'varchar', length: 64, nullable: true })
  rdDesignFee!: null | string;

  @Column({
    name: 'rd_equipment_debugging_fee',
    type: 'varchar',
    length: 64,
    nullable: true,
  })
  rdEquipmentDebuggingFee!: null | string;

  @Column({
    name: 'rd_entrusted_development',
    type: 'varchar',
    length: 64,
    nullable: true,
  })
  rdEntrustedDevelopment!: null | string;

  @Column({ name: 'rd_other_expense', type: 'varchar', length: 64, nullable: true })
  rdOtherExpense!: null | string;

  @Column({ name: 'file_class', type: 'int', nullable: true })
  fileClass!: null | number;

  @Column({ name: 'tax_category', type: 'varchar', length: 128, nullable: true })
  taxCategory!: null | string;

  @Column({ name: 'file_path', type: 'varchar', length: 500, nullable: true })
  filePath!: null | string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  remark!: null | string;

  @Column({ type: 'tinyint', default: 1 })
  status!: number;
}
