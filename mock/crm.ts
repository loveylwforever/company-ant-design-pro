import type { Request, Response } from 'express';
import { waitTime } from './utils';

/**
 * CRM 商机 mock：详情、表单、结果页共用同一份数据，
 * 字段与 src/pages/crm/types.ts 的 Opportunity 对齐。
 */
const opportunities = [
  {
    id: 'OP-2026-0412',
    name: '数据中台年度采购',
    customer: '上海云启智能科技有限公司',
    industry: '智能制造',
    stage: 'proposal',
    amount: 1286000,
    probability: 60,
    owner: '曲丽丽',
    team: '华东大区',
    source: '老客户续约',
    expectedCloseDate: '2026-12-31',
    createdAt: '2026-12-18 10:24',
    updatedAt: '2026-12-24 16:08',
    remark:
      '客户计划在 Q1 完成数据中台选型，本期采购包含平台 License、实施服务与两期培训，需在 12 月底前给出最终报价与技术方案。',
    contact: {
      name: '王昭君',
      title: '技术总监',
      phone: '138-0000-1234',
      email: 'wangzhaojun@yunqi-tech.com',
      address: '上海市浦东新区张江路 88 号 3 号楼',
    },
    products: [
      {
        id: 'PD-1',
        name: '数据中台 License',
        spec: '企业版 / 1 套',
        quantity: 1,
        unitPrice: 760000,
      },
      {
        id: 'PD-2',
        name: '实施服务',
        spec: '数据接入与建模',
        quantity: 40,
        unitPrice: 9000,
      },
      {
        id: 'PD-3',
        name: '培训服务',
        spec: '现场培训',
        quantity: 2,
        unitPrice: 18000,
      },
      {
        id: 'PD-4',
        name: '运维支持',
        spec: '一年期',
        quantity: 1,
        unitPrice: 130000,
      },
    ],
    logs: [
      {
        id: 'LOG-1',
        time: '2026-12-24 16:08',
        operator: '曲丽丽',
        action: '更新阶段',
        note: '阶段从「初步沟通」推进到「方案报价」。',
      },
      {
        id: 'LOG-2',
        time: '2026-12-22 14:30',
        operator: '曲丽丽',
        action: '提交方案',
        note: '已发送数据中台技术方案与报价单，等待客户内部评审。',
      },
      {
        id: 'LOG-3',
        time: '2026-12-19 09:40',
        operator: '王昭君',
        action: '需求确认',
        note: '客户确认接入 3 个业务系统，计划 Q1 上线。',
      },
      {
        id: 'LOG-4',
        time: '2026-12-18 10:24',
        operator: '曲丽丽',
        action: '创建商机',
        note: '来源：老客户续约，由客户成功团队转交。',
      },
    ],
  },
  {
    id: 'OP-2026-0408',
    name: 'CRM 私有化部署',
    customer: '恒瑞医药股份有限公司',
    industry: '医药制造',
    stage: 'negotiation',
    amount: 860000,
    probability: 75,
    owner: '李明',
    team: '华南大区',
    source: '客户转介绍',
    expectedCloseDate: '2027-01-20',
    createdAt: '2026-12-15 09:12',
    updatedAt: '2026-12-23 18:20',
    remark:
      '法务审核合同中，客户要求私有化部署与等保三级合规说明，交付周期需压缩到 45 天。',
    contact: {
      name: '陈嘉禾',
      title: '信息化负责人',
      phone: '139-0000-5678',
      email: 'chenjiahe@hengrui-pharm.com',
      address: '连云港市经济技术开发区东方大道 66 号',
    },
    products: [
      {
        id: 'PD-1',
        name: 'CRM 私有化 License',
        spec: '企业版 / 1 套',
        quantity: 1,
        unitPrice: 520000,
      },
      {
        id: 'PD-2',
        name: '实施与迁移',
        spec: '历史数据迁移',
        quantity: 30,
        unitPrice: 9000,
      },
      {
        id: 'PD-3',
        name: '等保合规支持',
        spec: '测评配合',
        quantity: 1,
        unitPrice: 70000,
      },
    ],
    logs: [
      {
        id: 'LOG-1',
        time: '2026-12-23 18:20',
        operator: '李明',
        action: '商务谈判',
        note: '合同条款已对齐，等待客户法务用印。',
      },
      {
        id: 'LOG-2',
        time: '2026-12-20 11:05',
        operator: '李明',
        action: '方案评审',
        note: '客户 IT 与安全团队完成方案评审，提出等保三级材料需求。',
      },
    ],
  },
  {
    id: 'OP-2026-0396',
    name: '门店会员系统升级',
    customer: '星野咖啡（上海）有限公司',
    industry: '连锁零售',
    stage: 'won',
    amount: 320000,
    probability: 100,
    owner: '张伟',
    team: '华东大区',
    source: '官网咨询',
    expectedCloseDate: '2026-12-10',
    createdAt: '2026-11-28 15:40',
    updatedAt: '2026-12-11 10:02',
    remark: '已签约，等待交付团队进场，首期覆盖 120 家门店。',
    contact: {
      name: '林一诺',
      title: '运营总监',
      phone: '137-0000-9012',
      email: 'linyinuo@xingye-coffee.com',
      address: '上海市静安区南京西路 1266 号',
    },
    products: [
      {
        id: 'PD-1',
        name: '会员系统标准版',
        spec: '120 门店',
        quantity: 120,
        unitPrice: 2000,
      },
      {
        id: 'PD-2',
        name: '开业辅导',
        spec: '远程',
        quantity: 4,
        unitPrice: 20000,
      },
    ],
    logs: [
      {
        id: 'LOG-1',
        time: '2026-12-11 10:02',
        operator: '张伟',
        action: '赢单',
        note: '合同已签署，转交付团队。',
      },
      {
        id: 'LOG-2',
        time: '2026-12-05 16:20',
        operator: '张伟',
        action: '商务谈判',
        note: '客户确认 120 家门店分两批上线。',
      },
    ],
  },
];

let seq = 0;
const nextId = () => {
  seq += 1;
  return `OP-2026-${String(40 + seq).padStart(4, '0')}`;
};

export default {
  'GET /api/crm/opportunities/latest': async (_req: Request, res: Response) => {
    await waitTime(200);
    res.send({ success: true, data: opportunities[0] });
  },

  'GET /api/crm/opportunities/:id': async (req: Request, res: Response) => {
    await waitTime(200);
    const found = opportunities.find((item) => item.id === req.params.id);
    res.send({ success: true, data: found ?? opportunities[0] });
  },

  'POST /api/crm/opportunities/basic': async (req: Request, res: Response) => {
    await waitTime(300);
    res.send({ success: true, data: { id: nextId() } });
  },

  'POST /api/crm/opportunities/draft': async (_req: Request, res: Response) => {
    await waitTime(200);
    res.send({ success: true, data: { id: nextId() } });
  },

  'POST /api/crm/opportunities/step': async (req: Request, res: Response) => {
    await waitTime(300);
    res.send({ success: true, data: { id: nextId() } });
  },
};