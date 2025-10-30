const config = {
    get() {
        return {
            url : process.env.VUE_APP_BASE_API_URL + process.env.VUE_APP_BASE_API + '/',
            name: process.env.VUE_APP_BASE_API,
			menuList:[
				{
					name: '新闻资讯管理',
					icon: '${frontMenu.fontClass}',
					child:[
						{
							name:'公告栏',
							url:'/index/newsList'
						},
					]
				},
				{
					name: '企业管理',
					icon: '${frontMenu.fontClass}',
					child:[
						{
							name:'企业',
							url:'/index/qiyeList'
						},
					]
				},
				{
					name: '招聘信息管理',
					icon: '${frontMenu.fontClass}',
					child:[
						{
							name:'招聘信息',
							url:'/index/zhaopinxinxiList'
						},
					]
				},
			]
        }
    },
    getProjectName(){
        return {
            projectName: "就业系统"
        } 
    }
}
export default config
