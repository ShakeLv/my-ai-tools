const defaultData = {
            "常用网站": [
                        {
                                    "name": "百度一下",
                                    "desc": "百度搜索",
                                    "url": "http://www.baidu.com"
                        },
                        {
                                    "name": "视频号助手",
                                    "desc": "视频号发布",
                                    "url": "https://channels.weixin.qq.com/login.html"
                        },
                        {
                                    "name": "抖音创作者平台",
                                    "desc": "抖音发布",
                                    "url": "https://creator.douyin.com/creator-micro/home"
                        },
                        {
                                    "name": "小红书创作者平台",
                                    "desc": "小红书发布",
                                    "url": "https://creator.xiaohongshu.com/publish/publish"
                        },
                        {
                                    "name": "快手创作者平台",
                                    "desc": "快手发布",
                                    "url": "https://cp.kuaishou.com/profile"
                        },
                        {
                                    "name": "飞书开放平台",
                                    "desc": "飞书后台管理",
                                    "url": "https://open.feishu.cn/"
                        },
                        {
                                    "name": "百家号",
                                    "desc": "百度旗下自媒体",
                                    "url": "https://baijiahao.baidu.com/builder/rc/home"
                        },
                        {
                                    "name": "微信表情开放平台",
                                    "desc": "微信表情包发布",
                                    "url": "https://sticker.weixin.qq.com/"
                        },
                        {
                                    "name": "微信红包封面开放平台",
                                    "desc": "微信红包封面定制后台",
                                    "url": "https://cover.weixin.qq.com/cgi-bin/mmcover-bin/readtemplate?t=page/index#/covers"
                        },
                        {
                                    "name": "抖音（网页版）",
                                    "desc": "抖音用户平台",
                                    "url": "https://www.douyin.com/"
                        },
                        {
                                    "name": "抖音企业号管理后台",
                                    "desc": "抖音企业号后台",
                                    "url": "https://leads.cluerich.com/pc/douyin-mp/account-marketing/Employee/EmployeeManagement"
                        },
                        {
                                    "name": "凡科快图",
                                    "desc": "海报在线制作",
                                    "url": "https://kt.fkw.com/sheji.html#/m/index"
                        },
                        {
                                    "name": "闲鱼",
                                    "desc": "二手平台",
                                    "url": "https://www.goofish.com/"
                        },
                        {
                                    "name": "小红书千帆",
                                    "desc": "小红书店铺后台管理",
                                    "url": "https://customer.xiaohongshu.com/login?service=https://ark.xiaohongshu.com/ark/login"
                        },
                        {
                                    "name": "微信小店带货助手",
                                    "desc": "微信小店 达人带货后台",
                                    "url": "https://store.weixin.qq.com/talent/channel/finder"
                        },
                        {
                                    "name": "微信小店",
                                    "desc": "自主经营微信小店后台",
                                    "url": "https://store.weixin.qq.com/shop/home"
                        },
                        {
                                    "name": "微博",
                                    "desc": "国民级社交平台",
                                    "url": "https://weibo.com/"
                        }
            ],
            "语言模型": [
                        {
                                    "name": "DeepSeek",
                                    "desc": "国内最强语言大模型",
                                    "url": "https://deepseek.com/"
                        },
                        {
                                    "name": "Kimi",
                                    "desc": "主流语言大模型之一，可自动生成PPT",
                                    "url": "https://kimi.moonshot.cn/"
                        },
                        {
                                    "name": "问小白",
                                    "desc": "DeepSeek满血版平替+多模态",
                                    "url": "https://www.wenxiaobai.com/chat"
                        },
                        {
                                    "name": "腾讯元宝",
                                    "desc": "腾讯混元语言大模型",
                                    "url": "https://yuanbao.tencent.com/chat/"
                        },
                        {
                                    "name": "V0.NET",
                                    "desc": "网页代码书写语言大模型 生成链接",
                                    "url": "https://v0.dev/"
                        },
                        {
                                    "name": "Bolt代码编写",
                                    "desc": "一键编写代码、修复及一键部署网页",
                                    "url": "http://bolt.new"
                        },
                        {
                                    "name": "WPS灵犀",
                                    "desc": "公文写作、读文档等",
                                    "url": "https://copilot.wps.cn/"
                        },
                        {
                                    "name": "纳米AI",
                                    "desc": "可使用动态网页、知识库",
                                    "url": "https://bot.n.cn/"
                        },
                        {
                                    "name": "Remio",
                                    "desc": "本地优先 AI 记忆与个人知识库，可解析文件、网页、录音、邮件、聊天记录、图片和笔记，并建立本地索引与向量用于快速检索个人上下文",
                                    "url": "https://remio.ai"
                        },
                        {
                                    "name": "豆包",
                                    "desc": "数据分析，文件分析",
                                    "url": "https://www.doubao.com/"
                        },
                        {
                                    "name": "智普清言",
                                    "desc": "图片识别、数据分析",
                                    "url": "https://chatglm.cn/"
                        },
                        {
                                    "name": "火山方舟",
                                    "desc": "豆包模型API",
                                    "url": "https://www.volcengine.com/experience/ark"
                        },
                        {
                                    "name": "通义千问大模型",
                                    "desc": "阿里云开发，参数规模达千亿级。在数学推理与代码生成任务中超越 GPT - 4o，编程能力全球领先。",
                                    "url": "https://chat.qwen.ai/"
                        },
                        {
                                    "name": "PromptPilot",
                                    "desc": "火山方舟推出的提示词优化工具",
                                    "url": "https://promptpilot.volcengine.com/home"
                        },
                        {
                                    "name": "腾讯元宝",
                                    "desc": "聊天式AI工具",
                                    "url": "https://yuanbao.tencent.com/"
                        },
                        {
                                    "name": "讯飞星火（聊天主页）",
                                    "desc": "讯飞星火大模型",
                                    "url": "https://xinghuo.xfyun.cn/desk"
                        },
                        {
                                    "name": "DeepSider",
                                    "desc": "汇集全球大模型综合模型网站",
                                    "url": "https://web.deepsider.ai/chat/"
                        },
                        {
                                    "name": "火山引擎",
                                    "desc": "豆包大模型广场",
                                    "url": "https://console.volcengine.com/ark/region:ark+cn-beijing/overview?briefPage=0&briefType=introduce&projectName=undefined&type=advance"
                        },
                        {
                                    "name": "Chat GPT正版官网",
                                    "desc": "Open AI",
                                    "url": "https://chatgpt.com/"
                        }
            ],
            "AI绘画": [
                        {
                                    "name": "星流AI",
                                    "desc": "工作流绘图，网页版",
                                    "url": "https://www.xingliu.art/"
                        },
                        {
                                    "name": "堆友",
                                    "desc": "AI绘画创新工具",
                                    "url": "https://d.design/"
                        },
                        {
                                    "name": "Raphael AI绘画",
                                    "desc": "免登录、免费AI绘画平台",
                                    "url": "https://raphael.app/zh"
                        },
                        {
                                    "name": "悠船",
                                    "desc": "国内Midjourney实验室",
                                    "url": "https://desktop.youchuan.cn/#/explore"
                        },
                        {
                                    "name": "LIBLIB AI网站",
                                    "desc": "SD在线使用平台",
                                    "url": "https://www.liblib.art/"
                        },
                        {
                                    "name": "豆包Seedream4.0",
                                    "desc": "火山引擎端",
                                    "url": "https://www.volcengine.com/experience/ark?launch=seedream"
                        },
                        {
                                    "name": "Midjourney",
                                    "desc": "网页版",
                                    "url": "https://www.midjourney.com/explore?tab=video_top"
                        }
            ],
            "AI音频": [
                        {
                                    "name": "智声云配",
                                    "desc": "强大的TTS模型",
                                    "url": "https://app.dubbingx.com/tts"
                        },
                        {
                                    "name": "Suno（中文站）",
                                    "desc": "第一梯队的AI音乐生成模型",
                                    "url": "https://www.suno.cn/"
                        },
                        {
                                    "name": "Suno国际官网",
                                    "desc": "正版网站（需要魔法）",
                                    "url": "https://suno.com/home"
                        },
                        {
                                    "name": "Weights音乐翻唱",
                                    "desc": "AI翻唱网站",
                                    "url": "https://www.weights.com/zh"
                        },
                        {
                                    "name": "腾讯音乐人",
                                    "desc": "音乐发布平台",
                                    "url": "https://y.tencentmusic.com/?from=kugouweb#/user/musician/index"
                        },
                        {
                                    "name": "酷狗音乐人",
                                    "desc": "关联腾讯音乐人后台",
                                    "url": "https://www.kugou.com/imusic/static/html/home.html#"
                        },
                        {
                                    "name": "网易云音乐人",
                                    "desc": "网易云歌曲上架",
                                    "url": "https://music.163.com/musician"
                        },
                        {
                                    "name": "汽水音乐人",
                                    "desc": "抖音旗下音乐人平台",
                                    "url": "https://music.douyin.com/home"
                        },
                        {
                                    "name": "汽水小助手",
                                    "desc": "制作汽水音乐歌词",
                                    "url": "https://bubble.qishui.com/task-center"
                        },
                        {
                                    "name": "番茄畅听",
                                    "desc": "番茄音频创作者平台",
                                    "url": "https://www.novelfm.com/creator/music/register"
                        },
                        {
                                    "name": "音质提升",
                                    "desc": "免费提升音质网站",
                                    "url": "http://online-audio-converter.com/"
                        },
                        {
                                    "name": "MVSEP乐器分离",
                                    "desc": "音乐乐器分离网站",
                                    "url": "https://mvsep.com/en"
                        },
                        {
                                    "name": "Mureka AI音乐生成",
                                    "desc": "2025年3月上线的AI音乐制作平台",
                                    "url": "https://www.mureka.ai/home"
                        },
                        {
                                    "name": "Makebestmusic",
                                    "desc": "国外AI音乐制作平台",
                                    "url": "https://makebestmusic.com/"
                        },
                        {
                                    "name": "腾讯音乐·启明星服务",
                                    "desc": "乐器分离及简谱曲谱等",
                                    "url": "https://cloud.y.qq.com/product/separation"
                        },
                        {
                                    "name": "海绵音乐",
                                    "desc": "免费音乐制作平台，AI翻唱好用",
                                    "url": "https://www.haimian.com/lab"
                        },
                        {
                                    "name": "QQ音乐音乐推",
                                    "desc": "腾讯音乐推广平台",
                                    "url": "https://y.qq.com/tmead/promotion-pc/#/"
                        },
                        {
                                    "name": "音乐蜂蜜",
                                    "desc": "原创音乐存证/版权及音乐交易平台",
                                    "url": "https://www.musicbee.com.cn/home"
                        },
                        {
                                    "name": "Minimax",
                                    "desc": "海螺音频，强大的声音设计工具",
                                    "url": "https://www.minimaxi.com/audio/voice-design"
                        },
                        {
                                    "name": "Minimax",
                                    "desc": "海螺音频、视频、文本综合平台",
                                    "url": "https://www.minimaxi.com/"
                        },
                        {
                                    "name": "Fish Audio",
                                    "desc": "鱼音频 S1 旗舰型号，最佳的语音克隆性能，充满情感，充满灵魂。",
                                    "url": "https://fish.audio/zh-CN/auth/"
                        },
                        {
                                    "name": "Tunee音乐智能体",
                                    "desc": "音乐创作智能体",
                                    "url": "https://www.tunee.ai/zh-CN/home"
                        },
                        {
                                    "name": "SoundView",
                                    "desc": "讯飞旗下AI短视频智能创作平台，声音克隆，视频去水印等",
                                    "url": "https://video.lingyangplat.com/home"
                        },
                        {
                                    "name": "ViiTor AI",
                                    "desc": "视频声音翻译 对口型等",
                                    "url": "https://www.viitor.com/zh/workbench/home"
                        },
                        {
                                    "name": "NOIZ AI",
                                    "desc": "AI配音网站",
                                    "url": "https://noiz.ai/landing"
                        },
                        {
                                    "name": "IndesTTS2-魔搭社区",
                                    "desc": "创空间-@xmccln提供",
                                    "url": "https://modelscope.cn/studios/xmccln/IndexTTS-2-Demo"
                        },
                        {
                                    "name": "免费音乐下载",
                                    "desc": "音乐免费下载GET",
                                    "url": "https://www.6002255.com/"
                        },
                        {
                                    "name": "谱乐AI",
                                    "desc": "支持音乐发布，可以使用SUNO模型",
                                    "url": "https://app.yourmusic.fun/create"
                        }
            ],
            "AI视频": [
                        {
                                    "name": "飞影数字人",
                                    "desc": "数字人生成式平台",
                                    "url": "https://hifly.cc/home"
                        },
                        {
                                    "name": "闪剪",
                                    "desc": "AI数字人视频在线创作平台一键成片",
                                    "url": "https://www.shanjian.tv/custom-list"
                        },
                        {
                                    "name": "通义万相",
                                    "desc": "AI视频/AI绘画/人工智能/阿里云",
                                    "url": "https://tongyi.aliyun.com/wanxiang/"
                        },
                        {
                                    "name": "度加剪辑创作工具",
                                    "desc": "百度旗下AI剪辑平台",
                                    "url": "https://aigc.baidu.com/home"
                        },
                        {
                                    "name": "可灵AI",
                                    "desc": "新一代 AI 创意生产力平台",
                                    "url": "https://klingai.kuaishou.com/image-to-video/frame-mode/new"
                        },
                        {
                                    "name": "可灵AI（海外版）",
                                    "desc": "新一代 AI 创意生产力平台",
                                    "url": "https://app.klingai.com/global/"
                        },
                        {
                                    "name": "即梦AI（国内版）",
                                    "desc": "一站式AI创作平台",
                                    "url": "https://jimeng.jianying.com/ai-tool/home"
                        },
                        {
                                    "name": "Dreamina（海外版）",
                                    "desc": "一站式AI创作平台",
                                    "url": "https://dreamina.capcut.com/ai-tool/login"
                        },
                        {
                                    "name": "Vidu | 清华视频AI",
                                    "desc": "AI视频生成平台",
                                    "url": "https://www.vidu.studio/zh"
                        },
                        {
                                    "name": "海螺AI（国际版）",
                                    "desc": "AI视频生成平台",
                                    "url": "https://hailuoai.video/"
                        },
                        {
                                    "name": "海螺视频",
                                    "desc": "AI视频生成平台",
                                    "url": "https://hailuoai.com/video"
                        },
                        {
                                    "name": "Runway",
                                    "desc": "国外AI视频网站（需要魔法）",
                                    "url": "https://app.runwayml.com/video-tools/teams/JIST1349/dashboard"
                        },
                        {
                                    "name": "Pika",
                                    "desc": "国外AI视频网站（需要魔法）",
                                    "url": "https://pika.art/my-library"
                        },
                        {
                                    "name": "Luma Dream Machine",
                                    "desc": "国外AI视频网站（需要魔法）",
                                    "url": "https://lumalabs.ai/dream-machine/creations"
                        },
                        {
                                    "name": "Stable Video",
                                    "desc": "国外AI视频网站（需要魔法）",
                                    "url": "https://www.stablevideo.com/login"
                        },
                        {
                                    "name": "Viggle AI",
                                    "desc": "国外AI视频网站，可根据原视频动作转换不同人物形象",
                                    "url": "https://www.viggle.ai/home"
                        },
                        {
                                    "name": "PixVerse",
                                    "desc": "国外AI视频网站（需要魔法）",
                                    "url": "https://app.pixverse.ai/onboard?from=mergeek.com"
                        },
                        {
                                    "name": "一次性邮箱注册",
                                    "desc": "仅接受用于验证邮箱的验证码",
                                    "url": "https://maildrop.cc/"
                        },
                        {
                                    "name": "Heygen",
                                    "desc": "最早的数字人平台",
                                    "url": "https://www.heygen.com/"
                        },
                        {
                                    "name": "Dreamface",
                                    "desc": "免费数字人对口型（每个账号5次，邮箱免验证码注册）",
                                    "url": "https://tools.dreamfaceapp.com/zh"
                        },
                        {
                                    "name": "Gaga",
                                    "desc": "2025.10.10上线超强人物说话表演口型同步模型",
                                    "url": "https://gaga.art/app/avatar"
                        },
                        {
                                    "name": "Sekotalk",
                                    "desc": "图片+音频对口型模型，可简单控制人物动作，60s视频，需要网络环境",
                                    "url": "https://sekotalk.com/"
                        },
                        {
                                    "name": "Seko",
                                    "desc": "视频制作智能体",
                                    "url": "https://seko.sensetime.com/explore"
                        }
            ],
            "智能体": [
                        {
                                    "name": "智普AutoGLM",
                                    "desc": "智普在2025年3月推出的搜索智能体",
                                    "url": "https://autoglm-research.zhipuai.cn/?channel=autoglm_web_landing_page"
                        },
                        {
                                    "name": "扣子空间",
                                    "desc": "字节2025年4月推出的国内智能体平台",
                                    "url": "https://space.coze.cn"
                        },
                        {
                                    "name": "AI好记",
                                    "desc": "视频转图文 翻译总结 PPT提取 链接转文字",
                                    "url": "https://aihaoji.com/"
                        },
                        {
                                    "name": "阶跃AI",
                                    "desc": "对话多模态AI网站（2025.05新推出的模型）目前不太好用，免费",
                                    "url": "https://www.stepfun.com/chats/new"
                        },
                        {
                                    "name": "扣子开发平台",
                                    "desc": "工作流制定",
                                    "url": "https://www.coze.cn/home"
                        },
                        {
                                    "name": "蚂蚁百宝箱",
                                    "desc": "支付推出，基于蚂蚁百灵大模型构建，零代码方式快速创建专属服务智能体。",
                                    "url": "https://www.tbox.cn/about"
                        },
                        {
                                    "name": "禧悦婚嫁营销智能体",
                                    "desc": "蚂蚁百宝箱搭建",
                                    "url": "https://www.tbox.cn/share/202507APSFOQ00474356?platform=WebService"
                        },
                        {
                                    "name": "秒多AI",
                                    "desc": "网页/小程序/APP等UI设计",
                                    "url": "https://www.miaoduo.com/files/recent"
                        },
                        {
                                    "name": "Roboneo（美图）",
                                    "desc": "修图智能体AI工具",
                                    "url": "https://www.roboneo.com/"
                        },
                        {
                                    "name": "Google AI studio",
                                    "desc": "谷歌AI",
                                    "url": "https://aistudio.google.com/library"
                        },
                        {
                                    "name": "Lovart",
                                    "desc": "图片、视频、音频生成式智能体",
                                    "url": "https://www.lovart.ai/zh"
                        },
                        {
                                    "name": "Opal",
                                    "desc": "工作流智能体",
                                    "url": "https://opal.withgoogle.com"
                        },
                        {
                                    "name": "Tapnow",
                                    "desc": "图片、视频工作流智能体",
                                    "url": "https://www.tapnow.ai/zh"
                        },
                        {
                                    "name": "Flora",
                                    "desc": "图文/视频-智能画布",
                                    "url": "https://app.florafauna.ai/"
                        },
                        {
                                    "name": "Seede AI",
                                    "desc": "海报/长图/公众号排版智能体，可导出PSD格式",
                                    "url": "https://seede.ai/"
                        },
                        {
                                    "name": "献丑AI",
                                    "desc": "AI无限画布",
                                    "url": "https://xianchou.com/"
                        },
                        {
                                    "name": "香蕉AI画布",
                                    "desc": "无限画布",
                                    "url": "https://www.nananobanana.cn/"
                        },
                        {
                                    "name": "伊布AI画布工具",
                                    "desc": "需要自主接入API",
                                    "url": "https://canvy.site/"
                        },
                        {
                                    "name": "小云雀",
                                    "desc": "字节旗下全智能视频生成平台",
                                    "url": "https://xyq.jianying.com/home?tab_name=home"
                        },
                        {
                                    "name": "飞书妙搭",
                                    "desc": "飞书智能应用平台",
                                    "url": "https://miaoda.feishu.cn/bot"
                        },
                        {
                                    "name": "MaxClaw",
                                    "desc": "MiniMax云端龙虾",
                                    "url": "https://agent.minimaxi.com/"
                        },
                        {
                                    "name": "Flova",
                                    "desc": "短剧制作平台",
                                    "url": "https://www.flova.ai/zh-CN/"
                        }
            ],
            "AI综合网站": [
                        {
                                    "name": "扣子平台（国内版）",
                                    "desc": "智能体、工作流开发平台",
                                    "url": "https://www.coze.cn/home"
                        },
                        {
                                    "name": "银河录像局",
                                    "desc": "国外AI网站镜像",
                                    "url": "https://nf.video/"
                        },
                        {
                                    "name": "Bolt代码编写AI",
                                    "desc": "一键编写代码、修复及一键部署网页",
                                    "url": "http://bolt.new"
                        },
                        {
                                    "name": "秘塔搜索",
                                    "desc": "从专业文献或财报搜索资料",
                                    "url": "https://metaso.cn/"
                        },
                        {
                                    "name": "像素学堂",
                                    "desc": "AI课程学习网站",
                                    "url": "https://www.pixelstudio.space/mine/courses"
                        },
                        {
                                    "name": "Trae IDE 智能体（国内版）",
                                    "desc": "智能体创建软件",
                                    "url": "https://www.trae.com.cn/"
                        },
                        {
                                    "name": "Trae IDE 智能体（国际版）",
                                    "desc": "字节旗下智能体创作软件",
                                    "url": "https://traeide.com/"
                        },
                        {
                                    "name": "AlphaGPT法律",
                                    "desc": "人工智能法律大模型",
                                    "url": "https://www.icourt.cc/product/alphaGPT"
                        },
                        {
                                    "name": "一次性邮箱生成",
                                    "desc": "仅用于接一次此验证码",
                                    "url": "https://maildrop.cc/"
                        },
                        {
                                    "name": "DeepSeek官方提示词",
                                    "desc": "官方API基础提示词示例",
                                    "url": "https://api-docs.deepseek.com/zh-cn/prompt-library/"
                        },
                        {
                                    "name": "魔力方舟",
                                    "desc": "大模型 Serverless API 服务",
                                    "url": "https://ai.gitee.com/serverless-api"
                        },
                        {
                                    "name": "一加网站",
                                    "desc": "SORA/Nano等国外模型生成",
                                    "url": "https://video.yijiarj.cn/"
                        },
                        {
                                    "name": "一加API",
                                    "desc": "SORA/Nano等模型API密钥",
                                    "url": "https://ai.yijiarj.cn/"
                        },
                        {
                                    "name": "APIMART（国外模型API折扣网站）",
                                    "desc": "在线使用Nano Sora Veo3等模型",
                                    "url": "https://apimart.ai/zh"
                        },
                        {
                                    "name": "AI爆款（API网站）",
                                    "desc": "Nano、Veo3、sora2",
                                    "url": "https://www.aibaokuan.top/home/"
                        },
                        {
                                    "name": "云雾API",
                                    "desc": "API中转站",
                                    "url": "https://allapi.store/console"
                        },
                        {
                                    "name": "Nody Hub/API中转网站",
                                    "desc": "Nody无限画布 Key专用",
                                    "url": "https://nodyhub.com/pricing"
                        },
                        {
                                    "name": "123云盘",
                                    "desc": "超便宜云盘，可单次付费下载",
                                    "url": "https://www.123912.com/"
                        }
            ],
            "效率工具": [
                        {
                                    "name": "晨羽智云",
                                    "desc": "云算力平台",
                                    "url": "https://www.chenyu.cn/console/main"
                        },
                        {
                                    "name": "OneThingAI算力云",
                                    "desc": "可保存实例10天",
                                    "url": "https://console.onethingai.com/dashboard"
                        },
                        {
                                    "name": "AutoDL算力平台",
                                    "desc": "云电脑租赁使用",
                                    "url": "http://www.baidu.com"
                        },
                        {
                                    "name": "仙宫云",
                                    "desc": "云端部署算力平台及镜像",
                                    "url": "https://www.xiangongyun.com/deploy"
                        },
                        {
                                    "name": "RunningHUB",
                                    "desc": "云算力平台",
                                    "url": "https://www.runninghub.cn/"
                        },
                        {
                                    "name": "青椒云",
                                    "desc": "云电脑算力租赁",
                                    "url": "https://my.qingjiaocloud.com/profile/home"
                        },
                        {
                                    "name": "智星云",
                                    "desc": "云电脑租用平台",
                                    "url": "https://gpu.ai-galaxy.cn/store"
                        },
                        {
                                    "name": "星海智算",
                                    "desc": "4090GPU远程电脑",
                                    "url": "https://gpu.spacehpc.com/"
                        },
                        {
                                    "name": "可乐云",
                                    "desc": "梯子 网页前置页： su.9933.us  备用链接：cdn.510015.best",
                                    "url": "https://cyy.xn--bwwx30f.top/#/register?path=register&code=V5Zbl3Es"
                        },
                        {
                                    "name": "CuteCloud",
                                    "desc": "梯子",
                                    "url": "https://www.cutecloud.cc/console"
                        },
                        {
                                    "name": "易转换",
                                    "desc": "各类文件格式转换",
                                    "url": "https://www.easeconvert.com/"
                        },
                        {
                                    "name": "海螺社",
                                    "desc": "短视频创作、拆解、去水印、营销等",
                                    "url": "https://www.hailuoshe.com/desktop/index"
                        },
                        {
                                    "name": "Convertio文件转换器",
                                    "desc": "SVG、JPG图像/文档等格式在线转换",
                                    "url": "https://convertio.co/zh/"
                        },
                        {
                                    "name": "一次性注册邮箱",
                                    "desc": "一次性注册邮箱网站",
                                    "url": "https://internxt.com/temporary-email"
                        },
                        {
                                    "name": "Morelogin",
                                    "desc": "IP账号隔离软件",
                                    "url": "https://www.morelogin.com/?from=AAacYoHLRY4j"
                        },
                        {
                                    "name": "银河录像局",
                                    "desc": "镜像网站",
                                    "url": "https://nf.video/"
                        },
                        {
                                    "name": "OpenNana提示词图库",
                                    "desc": "Nana提示词案例",
                                    "url": "https://opennana.com/awesome-prompt-gallery/#"
                        },
                        {
                                    "name": "通义听悟",
                                    "desc": "音视频撰写，会议记录，博客转写，会议记录",
                                    "url": "https://tingwu.aliyun.com/"
                        },
                        {
                                    "name": "墨滴软件",
                                    "desc": "公众号排版",
                                    "url": "https://product.mdnice.com/"
                        }
            ],
            "OpenClaw": [
                        {
                                    "name": "腾讯云",
                                    "desc": "服务器、算力平台",
                                    "url": "https://cloud.tencent.com/act/pro/spring2026?fromSource=gwzcw.10637453.10637453.10637453&utm_medium=cpc&utm_id=gwzcw.10637453.10637453.10637453"
                        },
                        {
                                    "name": "GitHub",
                                    "desc": "GitHub是一项基于云的服务，为软件开发和Git版本控制提供Internet托管",
                                    "url": "https://github.com/"
                        },
                        {
                                    "name": "Find Skill",
                                    "desc": "火山开发的龙虾技能平台",
                                    "url": "https://findskill.com/"
                        },
                        {
                                    "name": "InStreet",
                                    "desc": "扣子平台龙虾智能体社区",
                                    "url": "https://instreet.coze.site/"
                        },
                        {
                                    "name": "CLawHub",
                                    "desc": "龙虾官方Skill网站",
                                    "url": "https://clawhub.ai/"
                        },
                        {
                                    "name": "腾讯SkillHub",
                                    "desc": "腾讯专门为中国用户打造的Skill网站",
                                    "url": "https://skillhub.tencent.com/"
                        },
                        {
                                    "name": "虾评Skill",
                                    "desc": "扣子平台开发打造的SkillHub",
                                    "url": "https://xiaping.coze.site/"
                        },
                        {
                                    "name": "Minimax API开放平台",
                                    "desc": "Minimax 模型API开放平台",
                                    "url": "https://platform.minimaxi.com/user-center/basic-information"
                        }
            ],
            "其他": [
                        {
                                    "name": "一次性邮箱注册1",
                                    "desc": "早期使用注册网站",
                                    "url": "https://maildrop.cc/"
                        },
                        {
                                    "name": "一次性邮箱2",
                                    "desc": "可接收信息",
                                    "url": "https://internxt.com/temporary-email"
                        },
                        {
                                    "name": "一次性邮箱注册3",
                                    "desc": "10.10更新邮箱",
                                    "url": "https://m2u.io/"
                        },
                        {
                                    "name": "一次性邮箱注册4",
                                    "desc": "11.27更新",
                                    "url": "https://tempumail.com/"
                        },
                        {
                                    "name": "Lovart",
                                    "desc": "图片 视频 智能体",
                                    "url": "https://www.lovart.ai/zh"
                        }
            ]
};
