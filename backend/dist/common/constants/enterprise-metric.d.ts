export declare const ENTERPRISE_METRIC_CATALOG: readonly [{
    readonly key: "account_high_tech_declaration_exists";
    readonly label: "企业高企申报账号是否存在";
    readonly source: "账号信息";
    readonly unit: "是/否";
    readonly valueType: "boolean";
}, {
    readonly key: "account_soft_copyright_exists";
    readonly label: "软件著作权账号是否存在";
    readonly source: "账号信息";
    readonly unit: "是/否";
    readonly valueType: "boolean";
}, {
    readonly key: "balance_sheet_exists";
    readonly label: "科目余额表是否上传";
    readonly source: "财务附件";
    readonly unit: "是/否";
    readonly valueType: "boolean";
}, {
    readonly key: "business_license_exists";
    readonly label: "营业执照是否存在";
    readonly source: "企业证书";
    readonly unit: "是/否";
    readonly valueType: "boolean";
}, {
    readonly key: "contract_count";
    readonly label: "合同数量";
    readonly source: "合同发票";
    readonly unit: "份";
    readonly valueType: "number";
}, {
    readonly key: "employee_attachment_coverage_ratio";
    readonly label: "员工附件覆盖率";
    readonly source: "员工档案";
    readonly unit: "%";
    readonly valueType: "number";
}, {
    readonly key: "employee_attachment_count";
    readonly label: "有附件员工数量";
    readonly source: "员工档案";
    readonly unit: "人";
    readonly valueType: "number";
}, {
    readonly key: "enterprise_age_days";
    readonly label: "企业成立天数";
    readonly source: "企业基本资料";
    readonly unit: "天";
    readonly valueType: "number";
}, {
    readonly key: "employee_count";
    readonly label: "员工人数";
    readonly source: "员工档案";
    readonly unit: "人";
    readonly valueType: "number";
}, {
    readonly key: "equipment_photo_exists";
    readonly label: "设备照片是否存在";
    readonly source: "企业照片";
    readonly unit: "是/否";
    readonly valueType: "boolean";
}, {
    readonly key: "financial_statement_exists";
    readonly label: "财务报表是否上传";
    readonly source: "财务附件";
    readonly unit: "是/否";
    readonly valueType: "boolean";
}, {
    readonly key: "gaoxin_financial_period_complete";
    readonly label: "高企实际经营期财务年度是否齐全";
    readonly source: "财务资料";
    readonly unit: "是/否";
    readonly valueType: "boolean";
}, {
    readonly key: "finance_year_count";
    readonly label: "经营数据年度数量";
    readonly source: "财务资料";
    readonly unit: "年";
    readonly valueType: "number";
}, {
    readonly key: "tech_employee_count";
    readonly label: "科技人员数量";
    readonly source: "员工档案";
    readonly unit: "人";
    readonly valueType: "number";
}, {
    readonly key: "tech_employee_ratio";
    readonly label: "科技人员占比";
    readonly source: "员工档案";
    readonly unit: "%";
    readonly valueType: "number";
}, {
    readonly key: "core_ip_exists";
    readonly label: "是否存在核心知识产权";
    readonly source: "知识产权档案";
    readonly unit: "是/否";
    readonly valueType: "boolean";
}, {
    readonly key: "ip_count";
    readonly label: "知识产权数量";
    readonly source: "知识产权档案";
    readonly unit: "项";
    readonly valueType: "number";
}, {
    readonly key: "ip_rd_ps_chain_complete";
    readonly label: "IP-RD-PS-成果转化链路是否完善";
    readonly source: "研发与知识产权";
    readonly unit: "是/否";
    readonly valueType: "boolean";
}, {
    readonly key: "invoice_count";
    readonly label: "发票数量";
    readonly source: "合同发票";
    readonly unit: "张";
    readonly valueType: "number";
}, {
    readonly key: "latest_total_revenue";
    readonly label: "最近一年销售收入";
    readonly source: "财务资料";
    readonly unit: "万元";
    readonly valueType: "number";
}, {
    readonly key: "latest_high_tech_income";
    readonly label: "最近一年高新技术产品收入";
    readonly source: "财务资料";
    readonly unit: "万元";
    readonly valueType: "number";
}, {
    readonly key: "latest_high_tech_income_ratio";
    readonly label: "最近一年高新技术产品收入占比";
    readonly source: "财务资料";
    readonly unit: "%";
    readonly valueType: "number";
}, {
    readonly key: "personnel_info_exists";
    readonly label: "人员情况是否存在";
    readonly source: "员工档案";
    readonly unit: "是/否";
    readonly valueType: "boolean";
}, {
    readonly key: "sequence_ledger_exists";
    readonly label: "序时账是否上传";
    readonly source: "财务附件";
    readonly unit: "是/否";
    readonly valueType: "boolean";
}, {
    readonly key: "site_photo_exists";
    readonly label: "场地照片是否存在";
    readonly source: "企业照片";
    readonly unit: "是/否";
    readonly valueType: "boolean";
}, {
    readonly key: "three_year_rd_expense_ratio";
    readonly label: "近三年研发费用占销售收入比例";
    readonly source: "财务资料";
    readonly unit: "%";
    readonly valueType: "number";
}, {
    readonly key: "three_year_rd_expense_ratio_required";
    readonly label: "高企研发费用占比适用门槛";
    readonly source: "财务资料";
    readonly unit: "%";
    readonly valueType: "number";
}, {
    readonly key: "three_year_rd_expense_ratio_qualified";
    readonly label: "高企研发费用占比是否达标";
    readonly source: "财务资料";
    readonly unit: "是/否";
    readonly valueType: "boolean";
}, {
    readonly key: "training_photo_exists";
    readonly label: "人员培训照片是否存在";
    readonly source: "企业照片";
    readonly unit: "是/否";
    readonly valueType: "boolean";
}];
export type EnterpriseMetricKey = (typeof ENTERPRISE_METRIC_CATALOG)[number]['key'];
export declare const ENTERPRISE_METRIC_KEYS: Set<string>;
