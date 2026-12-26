import { PageContainer } from '@ant-design/pro-components';
import { history, useRequest } from '@umijs/max';
import {
  App,
  Button,
  Card,
  Checkbox,
  Col,
  DatePicker,
  Form,
  Input,
  InputNumber,
  Row,
  Select,
  Space,
  Tag,
} from 'antd';
import type { Dayjs } from 'dayjs';
import React, { useEffect, useState } from 'react';
import DictTag from './components/DictTag';
import { useEnums, useTemplates } from './hooks';
import { createProject, queryProducts } from './service';
import { useStyles } from './style';
import type { CreateProjectValues } from './types';
import { useProjectT } from './utils';

type FormValues = Omit<CreateProjectValues, 'startDate' | 'endDate'> & {
  range: [Dayjs, Dayjs];
};

/** 立项申请：基本信息 + 目标范围 + 交付物清单，提交即生成草稿交付物 */
const ProjectInitiatePage: React.FC = () => {
  const t = useProjectT();
  const { styles } = useStyles();
  const { message } = App.useApp();
  const [form] = Form.useForm<FormValues>();
  const { optionsOf, itemOf } = useEnums();
  const { templates, loading: templatesLoading } = useTemplates();
  const { data: products } = useRequest(() => queryProducts(), {
    formatResult: (res) => res,
  });
  const productOptions = (
    (products as { id: string; name: string }[] | undefined) ?? []
  ).map((product) => ({ label: product.name, value: product.id }));
  const [submitting, setSubmitting] = useState(false);

  const projectTemplates = templates.filter((it) => it.bizType === 'project');

  /** 模板异步到达后再勾选必备项，避免初始 values 拿到空数组 */
  useEffect(() => {
    if (!projectTemplates.length) return;
    const current = form.getFieldValue('templateIds');
    if (current?.length) return;
    form.setFieldValue(
      'templateIds',
      projectTemplates.filter((it) => it.required).map((it) => it.id),
    );
  }, [projectTemplates, form]);

  const onSubmit = async () => {
    const values = await form.validateFields().catch(() => null);
    if (!values) return;
    setSubmitting(true);
    try {
      const project = await createProject({
        ...values,
        startDate: values.range[0].format('YYYY-MM-DD'),
        endDate: values.range[1].format('YYYY-MM-DD'),
        templateIds: values.templateIds ?? [],
      });
      message.success(t('initiate.success', '立项申请已提交'));
      history.push(`/project/detail?id=${project.id}`);
    } catch (error) {
      message.error((error as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageContainer
      className={styles.pageShell}
      title={t('initiate.title', '立项申请')}
      content={t(
        'initiate.desc',
        '立项材料与交付物清单会一起落库；必备交付物通过评审后，项目才能进入执行中。',
      )}
    >
      <div className={styles.page}>
        <Card variant="borderless" styles={{ body: { padding: 0 } }}>
          <Form<FormValues>
            form={form}
            layout="vertical"
            initialValues={{ typeKey: 'self', budget: 100000, productIds: [] }}
          >
            <div className={styles.formBody}>
              <section className={styles.section}>
                <div className={styles.sectionHead}>
                  <span className={styles.sectionTitle}>
                    {t('initiate.sectionBasic', '基本信息')}
                  </span>
                  <span className={styles.sectionDesc}>
                    {t('initiate.sectionBasicDesc', '项目边界与负责人')}
                  </span>
                </div>
                <Row gutter={24}>
                  <Col xs={24} md={12}>
                    <Form.Item
                      name="name"
                      label={t('initiate.nameLabel', '项目名称')}
                      rules={[
                        {
                          required: true,
                          message: t('initiate.nameRequired', '请填写项目名称'),
                        },
                      ]}
                    >
                      <Input
                        maxLength={50}
                        placeholder={t(
                          'initiate.namePlaceholder',
                          '例如：云启数据中台一期',
                        )}
                      />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item
                      name="typeKey"
                      label={t('initiate.typeLabel', '项目类型')}
                      rules={[
                        {
                          required: true,
                          message: t('initiate.typeRequired', '请选择项目类型'),
                        },
                      ]}
                    >
                      <Select options={optionsOf('project.type')} />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item
                      name="manager"
                      label={t('field.manager', '负责人')}
                      rules={[
                        {
                          required: true,
                          message: t(
                            'initiate.managerRequired',
                            '请填写项目负责人',
                          ),
                        },
                      ]}
                    >
                      <Input maxLength={20} placeholder="曲丽丽" />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item
                      name="range"
                      label={t('initiate.periodLabel', '项目周期')}
                      rules={[
                        {
                          required: true,
                          message: t(
                            'initiate.periodRequired',
                            '请选择项目起止日期',
                          ),
                        },
                      ]}
                    >
                      <DatePicker.RangePicker style={{ width: '100%' }} />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item
                      name="budget"
                      label={t('project.field.budget', '预算')}
                      rules={[
                        {
                          required: true,
                          message: t(
                            'initiate.budgetRequired',
                            '请填写项目预算',
                          ),
                        },
                      ]}
                    >
                      <InputNumber<number>
                        min={0}
                        step={10000}
                        prefix="¥"
                        style={{ width: '100%' }}
                        formatter={(value) =>
                          `${value ?? ''}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
                        }
                        parser={(value) =>
                          Number(value?.replace(/,/g, '') ?? 0)
                        }
                      />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item
                      name="productIds"
                      label={t('initiate.products', '关联产品')}
                      extra={t(
                        'initiate.productsHint',
                        '项目可以不属于任何产品，个人项目、内部改进可以留空',
                      )}
                    >
                      <Select
                        mode="multiple"
                        allowClear
                        placeholder={t(
                          'initiate.productsPlaceholder',
                          '选择项目交付的产品',
                        )}
                        options={productOptions}
                      />
                    </Form.Item>
                  </Col>
                </Row>
              </section>

              <section className={styles.section}>
                <div className={styles.sectionHead}>
                  <span className={styles.sectionTitle}>
                    {t('initiate.sectionGoal', '目标与范围')}
                  </span>
                  <span className={styles.sectionDesc}>
                    {t(
                      'initiate.sectionGoalDesc',
                      '写清楚“做成什么”和“不做什么”',
                    )}
                  </span>
                </div>
                <Row gutter={24}>
                  <Col span={24}>
                    <Form.Item
                      name="goal"
                      label={t('project.field.goal', '项目目标')}
                      rules={[
                        {
                          required: true,
                          message: t('initiate.goalRequired', '请填写项目目标'),
                        },
                      ]}
                    >
                      <Input.TextArea
                        rows={2}
                        maxLength={200}
                        showCount
                        placeholder={t(
                          'initiate.goalPlaceholder',
                          '例如：完成数据中台 2.4 版本建设，支撑 6 个业务域的数据分析',
                        )}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={24}>
                    <Form.Item
                      name="scope"
                      label={t('project.field.scope', '范围说明')}
                    >
                      <Input.TextArea
                        rows={2}
                        maxLength={300}
                        showCount
                        placeholder={t(
                          'initiate.scopePlaceholder',
                          '例如：包含平台与实施服务，不包含移动端 BI',
                        )}
                      />
                    </Form.Item>
                  </Col>
                </Row>
              </section>

              <section className={styles.section}>
                <div className={styles.sectionHead}>
                  <span className={styles.sectionTitle}>
                    {t('initiate.sectionDeliverables', '交付物清单')}
                  </span>
                  <span className={styles.sectionDesc}>
                    {t(
                      'initiate.sectionDeliverablesDesc',
                      '按模板勾选，提交后自动生成草稿，可后续补充',
                    )}
                  </span>
                </div>
                <Form.Item name="templateIds">
                  <Checkbox.Group style={{ width: '100%' }}>
                    <Row gutter={[24, 12]}>
                      {projectTemplates.map((template) => (
                        <Col xs={24} md={12} key={template.id}>
                          <Checkbox value={template.id}>
                            <Space size={6} wrap>
                              <span>{template.name}</span>
                              {template.required ? (
                                <Tag color="gold" variant="filled">
                                  {t('deliverable.required', '必备')}
                                </Tag>
                              ) : null}
                              {template.stageKey ? (
                                <DictTag
                                  item={itemOf(
                                    'project.stage',
                                    template.stageKey,
                                  )}
                                />
                              ) : null}
                            </Space>
                          </Checkbox>
                          <div
                            className={styles.muted}
                            style={{ marginLeft: 24 }}
                          >
                            {template.description}
                          </div>
                        </Col>
                      ))}
                    </Row>
                  </Checkbox.Group>
                </Form.Item>
              </section>
            </div>

            <div className={styles.formFooter}>
              <span className={styles.footerHint}>
                {t(
                  'initiate.footerHint',
                  '提交后进入立项评审，必备交付物通过后才能推进到执行中',
                )}
              </span>
              <div className={styles.footerActions}>
                <Button onClick={() => history.push('/project/list')}>
                  {t('common.cancel', '取消')}
                </Button>
                <Button
                  type="primary"
                  loading={submitting}
                  disabled={templatesLoading}
                  onClick={onSubmit}
                >
                  {t('initiate.submit', '提交立项')}
                </Button>
              </div>
            </div>
          </Form>
        </Card>
      </div>
    </PageContainer>
  );
};

export default ProjectInitiatePage;
