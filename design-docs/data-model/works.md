# works design // 作品数据库模型设计 # 存档案 作品层

记录用户添加的作品信息

## books // 书籍类表

id // 作品唯一标识
cover_portrait // 竖向封面
original_title // 原名
translated_title // 译名
alias_title:[""] // 别名
brief // 简介

// categories / style / genre / tags 均为「预设词库点选 + 可当场扩充」
categories:["文本", "漫画", ""] // 作品类型
style:["日系", "英伦风", "西幻", "国风", "美墨"] // 作品风格
genre:["名著", "经典", "轻小说", "文学", "出版", "网文"] // 体裁/出版形态，仅 book
tags:[] // 标签

startAt // 开始连载时间
lastAt // 最后更新时间
serialStatus // 连载状态
volume // 内容量（xxx字/xx页/xx章）

characters:["", "", "", "", "", ""] // 作品中出现的角色（部分）
detail // 详情
author // 作者
producer // 制作方
distributor // 发行方

createdAt // 创建时间
updatedAt // 更新时间

## videos //  视频类表

id // 作品唯一标识
cover_portrait // 竖向封面
cover_landscape // 横向封面
original_title // 原名
translated_title // 译名
alias_title:[""] // 别名

categories:["动漫", "电影", "剧集", "综艺", "纪录片"] // 作品类型
style:[] // 作品风格
tags:[] // 标签

startAt // 开始连载/首播时间
lastAt // 最后更新时间
serialStatus // 连载状态
volume // 内容量（xxx集）

characters:["", "", "", "", "", ""] // 作品中出现的角色（部分）
detail // 详情
author // 作者
producer // 制作方
distributor // 发行方

createdAt // 创建时间
updatedAt // 更新时间

## games // 游戏类表

id // 作品唯一标识
cover_portrait // 竖向封面
cover_landscape // 横向封面
original_title // 原名
translated_title // 译名
alias_title:[""] // 别名

categories:[""] // 作品类型
style:["", "", "", ""] // 作品风格
tags:["SLG", "Gal", "", ""] // 标签

startAt // 游戏首发时间
lastAt // 最后更新时间
serialStatus // 更新状态
volume // 内容量（xxx小时）

characters:["", "", "", "", "", ""] // 作品中出现的角色（部分）
detail // 详情
author // 作者
producer // 制作方
publisher // 发行方
createdAt // 创建时间
updatedAt // 更新时间

## audios // 音频类表

id // 作品唯一标识
cover_square // 方形封面
original_title // 原名
translated_title // 译名
alias_title:[""] // 别名

categories:["音乐", "说书", "广播剧", ""] // 作品类型
style:[] // 作品风格
tags:[] // 标签

characters:["", "", "", "", "", ""] // 作品中出现的角色（部分）
detail // 详情
author // 作者
producer // 制作方
distributor // 发行方

createdAt // 创建时间
updatedAt // 更新时间
