import {
  CopyOutlined,
  FileTextOutlined,
  RocketOutlined,
} from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { history, useIntl, useSearchParams } from '@umijs/max';
import {
  Alert,
  App,
  Button,
  Card,
  Descriptions,
  Empty,
  Modal,
  Result,
  Skeleton,
  Space,
  Steps,
  Tabs,
  Tag,
  Timeline,
} from 'antd';
import React, { useState } from 'react';
import DeliverablePanel from './components/DeliverablePanel';
import DictTag from './components/DictTag';
import PageTitle from './components/PageTitle';
import { useEnums, useProject } from './hooks';
import { advanceProjectStage } from './service';
import { useStyles } from './style';
import {
  dictLabel,
  formatDateRange,
  formatMoney,
  stageProgress,
  useProjectT,
} from './utils';

/** 项目详情：概览 + 交付物，阶段推进必须过门禁 */
const ProjectDetailPage: React.FC = () => {
  const t = useProjectT();
  const intl = useIntl();
  const { styles } = useStyles();
  const { message } = App.useApp();
  const [params] = useSearchParams();
  const id = params.get('id') ?? undefined;
  const { project, loading, error, refresh } = useProject(id);
  const { itemOf, itemsOf } = useEnums();
  const [tab, setTab] = useState('overview');
  const [advanceOpen, setAdvanceOpen] = useState(false);
  const [advancing, setAdvancing] = useState(false);

  if (!id) {
    return (
      <PageContainer
        className={styles.pageShell}
        title={t('project.detailTitle', '项目详情')}
      >
        <Card variant="borderless">
          <Result
            status="404"
            title={t('project.missingId', '缺少项目编号')}
            extra={
              <Button
                type="primary"
                onClick={() => history.push('/project/list')}
              >
                {t('common.backToList', '返回项目台账')}
              </Button>
            }
          />
        </Card>
      </PageContainer>
    );
  }

  if (!project) {
    return (
      <PageContainer
        className={styles.pageShell}
        title={t('project.detailTitle', '项目详情')}
      >
        <Card variant="borderless">
          {loading ? (
            <Skeleton active paragraph={{ rows: 10 }} />
          ) : (
            <Result
              status="404"
              title={t('project.notFound', '项目不存在或已删除')}
              subTitle={error?.message}
              extra={
                <Button
                  type="primary"
                  onClick={() => history.push('/project/list')}
                >
                  {t('common.backToList', '返回项目台账')}
                </Button>
              }
            />
          )}
        </Card>
      </PageContainer>
    );
  }

  const stageItems = itemsOf('project.stage').filter(
    (it) => it.key !== 'terminated',
  );
  const currentIndex = stageItems.findIndex(
    (it) => it.key === project.stageKey,
  );
  const nextStage =
    currentIndex >= 0 ? stageItems[currentIndex + 1] : undefined;
  const gate = project.gates.find((it) => it.stageKey === nextStage?.key);
  const stageLabel = itemOf('project.stage', project.stageKey);

  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(project.id);
      message.success(t('project.copied', '项目编号已复制'));
    } catch {
      message.warning(t('project.copyFailed', '浏览器不允许读取剪贴板'));
    }
  };

  const advance = async () => {
    if (!nextStage) return;
    setAdvancing(true);
    try {
      await advanceProjectStage(project.id, nextStage.key);
      message.success(
        t('project.advanced', '项目已推进到「{stage}」', {
          stage: dictLabel(nextStage, intl.locale),
        }),
      );
      setAdvanceOpen(false);
      refresh();
    } catch (error) {
      message.error((error as Error).message);
    } finally {
      setAdvancing(false);
    }
  };

  const gateRows = gate?.required ?? [];

  return (
    <PageContainer
      className={styles.pageShell}
      title={
        <PageTitle
          title={project.name}
          tags={
            <>
              <DictTag item={stageLabel} />
              <DictTag item={itemOf('project.type', project.typeKey)} />
            </>
          }
        />
      }
      subTitle={project.code}
      extra={
        <div className={styles.headerExtra}>
          <Button icon={<CopyOutlined />} onClick={copyId}>
            {t('project.copyId', '复制编号')}
          </Button>
          {nextStage ? (
            <Button
              type="primary"
              icon={<RocketOutlined />}
              onClick={() => setAdvanceOpen(true)}
            >
              {t('project.advance', '推进阶段')}
            </Button>
          ) : null}
        </div>
      }
    >
      <div className={styles.page}>
        <Card variant="borderless" styles={{ body: { padding: 0 } }}>
          <div className={styles.metrics}>
            <div>
              <div className={styles.metricLabel}>
                {t('project.field.progress', '阶段进度')}
              </div>
              <div className={styles.metricValue}>
                {stageProgress(project.stageKey) === null
                  ? '-'
                  : `${stageProgress(project.stageKey)}%`}
              </div>
              <div className={styles.metricMeta}>
                {stageLabel
                  ? dictLabel(stageLabel, intl.locale)
                  : project.stageKey}
              </div>
            </div>
            <div>
              <div className={styles.metricLabel}>
                {t('project.field.budget', '预算')}
              </div>
              <div className={styles.metricValue}>
                {formatMoney(project.budget)}
              </div>
              <div className={styles.metricMeta}>
                {t('project.budgetMeta', '当前项目总预算')}
              </div>
            </div>
            <div>
              <div className={styles.metricLabel}>
                {t('project.field.deliverables', '必备交付物')}
              </div>
              <div className={styles.metricValue}>
                {project.deliverableStat.approved} /{' '}
                {project.deliverableStat.required}
              </div>
              <div className={styles.metricMeta}>
                {t('project.deliverableMeta', '已通过评审的必备项')}
              </div>
            </div>
            <div>
              <div className={styles.metricLabel}>
                {t('project.field.health', '健康度')}
              </div>
              <div className={styles.metricValue}>
                <DictTag item={itemOf('project.health', project.healthKey)} />
              </div>
              <div className={styles.metricMeta}>
                {t('project.memberMeta', '{count} 位成员', {
                  count: project.memberCount,
                })}
              </div>
            </div>
          </div>
        </Card>

        <Tabs
          activeKey={tab}
          onChange={setTab}
          items={[
            {
              key: 'overview',
              label: t('project.tab.overview', '概览'),
              children: (
                <div className={styles.page}>
                  <Card
                    variant="borderless"
                    title={t('project.basicInfo', '基本信息')}
                  >
                    <Descriptions
                      column={{ xs: 1, md: 2 }}
                      items={[
                        {
                          key: 'type',
                          label: t('project.field.type', '项目类型'),
                          children: (
                            <DictTag
                              item={itemOf('project.type', project.typeKey)}
                            />
                          ),
                        },
                        {
                          key: 'stage',
                          label: t('project.field.stage', '项目阶段'),
                          children: <DictTag item={stageLabel} />,
                        },
                        {
                          key: 'manager',
                          label: t('field.manager', '负责人'),
                          children: project.manager,
                        },
                        {
                          key: 'members',
                          label: t('project.field.members', '项目成员'),
                          children: t('project.members', '{count} 人', {
                            count: project.memberCount,
                          }),
                        },
                        {
                          key: 'period',
                          label: t('project.field.period', '项目周期'),
                          children: formatDateRange(
                            project.startDate,
                            project.endDate,
                          ),
                        },
                        {
                          key: 'budget',
                          label: t('project.field.budget', '预算'),
                          children: formatMoney(project.budget),
                        },
                        {
                          key: 'health',
                          label: t('project.field.health', '健康度'),
                          children: (
                            <DictTag
                              item={itemOf('project.health', project.healthKey)}
                            />
                          ),
                        },
                        {
                          key: 'createdAt',
                          label: t('field.createdAt', '创建时间'),
                          children: project.createdAt,
                        },
                        {
                          key: 'updatedAt',
                          label: t('field.updatedAt', '更新时间'),
                          children: project.updatedAt,
                        },
                      ]}
                    />
                  </Card>

                  <Card
                    variant="borderless"
                    title={t('project.goalScope', '目标与范围')}
                  >
                    <Descriptions
                      column={1}
                      items={[
                        {
                          key: 'goal',
                          label: t('project.field.goal', '项目目标'),
                          children: project.goal || '-',
                        },
                        {
                          key: 'scope',
                          label: t('project.field.scope', '范围说明'),
                          children: project.scope || '-',
                        },
                        {
                          key: 'products',
                          label: t('project.field.products', '关联产品'),
                          children: project.products.length ? (
                            <Space wrap>
                              {project.products.map((product) => (
                                <Button
                                  key={product.id}
                                  type="link"
                                  className={styles.linkButton}
                                  onClick={() =>
                                    history.push(
                                      `/project/products/detail?id=${product.id}`,
                                    )
                                  }
                                >
                                  {product.name}
                                </Button>
                              ))}
                            </Space>
                          ) : (
                            <span className={styles.muted}>
                              {t('project.noProduct', '未关联产品')}
                            </span>
                          ),
                        },
                      ]}
                    />
                  </Card>

                  <Card
                    variant="borderless"
                    title={t('project.milestones', '里程碑')}
                  >
                    {project.milestones.length ? (
                      <Timeline
                        items={project.milestones.map((milestone) => ({
                          key: milestone.id,
                          color:
                            milestone.status === 'done'
                              ? 'green'
                              : milestone.status === 'doing'
                                ? 'blue'
                                : 'gray',
                          content: (
                            <div>
                              <div>
                                {milestone.name}
                                <span
                                  className={styles.muted}
                                  style={{ marginLeft: 8 }}
                                >
                                  {milestone.date}
                                </span>
                              </div>
                              <div className={styles.muted}>
                                {milestone.status === 'done'
                                  ? t('project.milestone.done', '已完成')
                                  : milestone.status === 'doing'
                                    ? t('project.milestone.doing', '进行中')
                                    : t('project.milestone.todo', '未开始')}
                              </div>
                            </div>
                          ),
                        }))}
                      />
                    ) : (
                      <Empty
                        image={Empty.PRESENTED_IMAGE_SIMPLE}
                        description={t('project.noMilestone', '还没有里程碑')}
                      />
                    )}
                  </Card>
                </div>
              ),
            },
            {
              key: 'deliverables',
              label: t('project.tab.deliverables', '交付物与门禁'),
              children: (
                <div className={styles.page}>
                  <Card
                    variant="borderless"
                    title={t('project.gate.title', '阶段门禁')}
                    extra={
                      nextStage ? (
                        <Button
                          type="primary"
                          ghost
                          onClick={() => setAdvanceOpen(true)}
                        >
                          {t('project.advance', '推进阶段')}
                        </Button>
                      ) : null
                    }
                  >
                    {project.stageKey === 'terminated' ? null : (
                      <Steps
                        size="small"
                        current={Math.max(currentIndex, 0)}
                        items={stageItems.map((it) => ({
                          title: dictLabel(it, intl.locale),
                        }))}
                        style={{ marginBottom: 20 }}
                      />
                    )}
                    {nextStage ? (
                      <>
                        <Alert
                          showIcon
                          type={gate?.pass ? 'success' : 'warning'}
                          title={
                            gate?.pass
                              ? t(
                                  'project.gate.pass',
                                  '「{stage}」门禁已满足，可以推进',
                                  {
                                    stage: dictLabel(nextStage, intl.locale),
                                  },
                                )
                              : t(
                                  'project.gate.fail',
                                  '推进到「{stage}」前，以下必备交付物需全部通过评审',
                                  {
                                    stage: dictLabel(nextStage, intl.locale),
                                  },
                                )
                          }
                          style={{ marginBottom: 12 }}
                        />
                        <div className={styles.gateList}>
                          {gateRows.map((row) => (
                            <div
                              key={row.templateId}
                              className={styles.gateItem}
                            >
                              <span className={styles.gateName}>
                                <FileTextOutlined />
                                {row.name}
                              </span>
                              {row.statusKey ? (
                                <DictTag
                                  item={itemOf(
                                    'deliverable.status',
                                    row.statusKey,
                                  )}
                                />
                              ) : (
                                <Tag variant="filled">
                                  {t('project.gate.notGenerated', '未生成')}
                                </Tag>
                              )}
                            </div>
                          ))}
                        </div>
                      </>
                    ) : (
                      <Alert
                        showIcon
                        type={
                          project.stageKey === 'terminated'
                            ? 'warning'
                            : 'success'
                        }
                        title={
                          project.stageKey === 'terminated'
                            ? t(
                                'project.gate.terminated',
                                '项目已终止，没有后续阶段',
                              )
                            : t(
                                'project.gate.finished',
                                '项目已结项，所有阶段门禁已完成',
                              )
                        }
                      />
                    )}
                  </Card>

                  <DeliverablePanel
                    bizType="project"
                    bizId={project.id}
                    projectId={project.id}
                  />
                </div>
              ),
            },
          ]}
        />
      </div>

      <Modal
        open={advanceOpen}
        title={t('project.advanceTitle', '推进到「{stage}」', {
          stage: nextStage ? dictLabel(nextStage, intl.locale) : '-',
        })}
        onCancel={() => setAdvanceOpen(false)}
        footer={
          <Space>
            <Button onClick={() => setAdvanceOpen(false)}>
              {t('common.cancel', '取消')}
            </Button>
            {!gate?.pass ? (
              <Button
                onClick={() => {
                  setAdvanceOpen(false);
                  setTab('deliverables');
                }}
              >
                {t('project.gate.fix', '去补齐交付物')}
              </Button>
            ) : null}
            <Button
              type="primary"
              disabled={!gate?.pass}
              loading={advancing}
              onClick={advance}
            >
              {t('project.gate.confirm', '确认推进')}
            </Button>
          </Space>
        }
      >
        {gate?.pass ? (
          <Alert
            showIcon
            type="success"
            title={t('project.gate.allPass', '该阶段必备交付物均已通过评审')}
          />
        ) : (
          <>
            <Alert
              showIcon
              type="warning"
              title={t(
                'project.gate.blocked',
                '以下交付物未通过评审，暂不能推进阶段',
              )}
              style={{ marginBottom: 12 }}
            />
            <div className={styles.gateList}>
              {gateRows
                .filter((row) => row.statusKey !== 'approved')
                .map((row) => (
                  <div key={row.templateId} className={styles.gateItem}>
                    <span>{row.name}</span>
                    {row.statusKey ? (
                      <DictTag
                        item={itemOf('deliverable.status', row.statusKey)}
                      />
                    ) : (
                      <Tag variant="filled">
                        {t('project.gate.notGenerated', '未生成')}
                      </Tag>
                    )}
                  </div>
                ))}
            </div>
          </>
        )}
      </Modal>
    </PageContainer>
  );
};

export default ProjectDetailPage;
