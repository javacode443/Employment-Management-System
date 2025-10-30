	import {
		createRouter,
		createWebHashHistory
	} from 'vue-router'
	import news from '@/views/news/list'
	import qiye from '@/views/qiye/list'
	import gangweileixing from '@/views/gangweileixing/list'
	import zhaopinxinxi from '@/views/zhaopinxinxi/list'
	import yonghu from '@/views/yonghu/list'
	import gangweishenqing from '@/views/gangweishenqing/list'
	import mianshijieguo from '@/views/mianshijieguo/list'
	import storeup from '@/views/storeup/list'
	import config from '@/views/config/list'
	import users from '@/views/users/list'
	import mianshitongzhi from '@/views/mianshitongzhi/list'
	import qiyeRegister from '@/views/qiye/register'
	import qiyeCenter from '@/views/qiye/center'

export const routes = [{
		path: '/login',
		name: 'login',
		component: () => import('../views/login.vue')
	},{
		path: '/',
		name: '首页',
		component: () => import('../views/index'),
		children: [{
			path: '/',
			name: '首页',
			component: () => import('../views/HomeView.vue'),
			meta: {
				affix: true
			}
		}, {
			path: '/updatepassword',
			name: '修改密码',
			component: () => import('../views/updatepassword.vue')
		}
		
		,{
			path: '/qiyeCenter',
			name: '企业个人中心',
			component: qiyeCenter
		}
		,{
			path: '/news',
			name: '公告栏',
			component: news
		}
		,{
			path: '/qiye',
			name: '企业',
			component: qiye
		}
		,{
			path: '/gangweileixing',
			name: '岗位类型',
			component: gangweileixing
		}
		,{
			path: '/zhaopinxinxi',
			name: '招聘信息',
			component: zhaopinxinxi
		}
		,{
			path: '/yonghu',
			name: '用户',
			component: yonghu
		}
		,{
			path: '/gangweishenqing',
			name: '岗位申请',
			component: gangweishenqing
		}
		,{
			path: '/mianshijieguo',
			name: '面试结果',
			component: mianshijieguo
		}
		,{
			path: '/storeup',
			name: '我的收藏',
			component: storeup
		}
		,{
			path: '/config',
			name: '轮播图',
			component: config
		}
		,{
			path: '/users',
			name: '管理员',
			component: users
		}
		,{
			path: '/mianshitongzhi',
			name: '面试通知',
			component: mianshitongzhi
		}
		]
	},
	{
		path: '/qiyeRegister',
		name: '企业注册',
		component: qiyeRegister
	},
]

const router = createRouter({
	history: createWebHashHistory(process.env.BASE_URL),
	routes
})

export default router
