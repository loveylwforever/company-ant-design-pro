export default [
  {
    path: '/user',
    layout: false,
    routes: [
      {
        name: 'login',
        path: '/user/login',
        component: './user/login',
      },
    ],
  },
  {
    path: '/welcome',
    name: 'welcome',
    icon: 'smile',
    component: './Welcome',
  },
  {
    path: '/admin',
    name: 'admin',
    icon: 'crown',
    access: 'canAdmin',
    routes: [
      {
        path: '/admin',
        redirect: '/admin/sub-page',
      },
      {
        path: '/admin/sub-page',
        name: 'sub-page',
        component: './Admin',
      },
    ],
  },
  {
    name: 'list.table-list',
    icon: 'table',
    path: '/list',
    component: './table-list',
  },
  {
    name: 'model',
    icon: 'appstore',
    path: '/model',
    component: './model',
  },
  {
    name: 'chatbot',
    icon: 'robot',
    path: '/chatbot',
    component: './chatbot',
  },
  {
    path: '/crm',
    name: 'crm',
    icon: 'team',
    routes: [
      {
        path: '/crm',
        redirect: '/crm/detail/basic',
      },
      {
        path: '/crm/detail',
        name: 'detail',
        routes: [
          {
            path: '/crm/detail',
            redirect: '/crm/detail/basic',
          },
          {
            name: 'basic',
            path: '/crm/detail/basic',
            component: './crm/detail/basic',
          },
          {
            name: 'advanced',
            path: '/crm/detail/advanced',
            component: './crm/detail/advanced',
          },
        ],
      },
      {
        path: '/crm/form',
        name: 'form',
        routes: [
          {
            path: '/crm/form',
            redirect: '/crm/form/basic',
          },
          {
            name: 'basic',
            path: '/crm/form/basic',
            component: './crm/form/basic',
          },
          {
            name: 'step',
            path: '/crm/form/step',
            component: './crm/form/step',
          },
        ],
      },
      {
        path: '/crm/result',
        name: 'result',
        routes: [
          {
            path: '/crm/result',
            redirect: '/crm/result/success',
          },
          {
            name: 'success',
            path: '/crm/result/success',
            component: './crm/result/success',
          },
          {
            name: 'fail',
            path: '/crm/result/fail',
            component: './crm/result/fail',
          },
          {
            name: 'processing',
            path: '/crm/result/processing',
            component: './crm/result/processing',
          },
        ],
      },
    ],
  },
  {
    path: '/project',
    name: 'project',
    icon: 'project',
    routes: [
      {
        path: '/project',
        redirect: '/project/list',
      },
      {
        name: 'list',
        path: '/project/list',
        component: './project/list',
      },
      {
        name: 'initiate',
        path: '/project/initiate',
        component: './project/initiate',
      },
      {
        path: '/project/detail',
        component: './project/detail',
      },
      {
        name: 'products',
        path: '/project/products',
        component: './project/products',
      },
      {
        path: '/project/products/detail',
        component: './project/products/detail',
      },
      {
        name: 'deliverables',
        path: '/project/deliverables',
        component: './project/deliverables',
      },
      {
        name: 'settings',
        path: '/project/settings',
        component: './project/settings',
      },
    ],
  },
  {
    name: 'account',
    icon: 'user',
    path: '/account',
    component: './account',
  },
  {
    path: '/',
    redirect: '/welcome',
  },
  {
    component: './exception/404',
    layout: false,
    path: './*',
  },
];
