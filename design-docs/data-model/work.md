# 作品数据模型 work // 存档案 作品层

## 书籍 book

id:
cover_portrait:
original_title:
translated_title:
alias_title:[""]
brief:

categories:["文本", "漫画", ""]
style:["日系", "英伦风", "西幻", "国风", "美墨"]
体裁:["名著", "经典", "轻小说", "文学", "出版", "网文"]
tags:[]

开始连载时间:
最后更新时间:
连载状态:
内容量:xxx字/xx页/xx章

characters:["", "", "", "", "", ""]
detail:
author:
producer:

createdAt / updatedAt

## 视频 video

id:
cover_portrait:
cover_landscape:
original_title:
translated_title:
alias_title:[""]

categories:["动漫", "电影", "剧集", "综艺", "记录片"]
style:[]
tags:[]

开始连载时间:
最后更新时间:
连载状态:
内容量:xxx集/

characters:["", "", "", "", "", ""]
detail:
author:
producer:

createdAt / updatedAt

## 游戏 game

id:
cover_portrait:
cover_landscape:
original_title:
translated_title:
alias_title:[""]

categories:[""]
style:["", "", "", ""]
tags:["SLG", "Gal", "", ""]

开始连载时间:
最后更新时间:
连载状态:
内容量:xxx小时

characters:["", "", "", "", "", ""]
detail:
author:
producer:

createdAt / updatedAt

## 音频 audio

id:
cover_square:
original_title:
translated_title:
alias_title:[""]

categories:["音乐", "说书", "广播剧", ""]
style:[]
tags:[]

characters:["", "", "", "", "", ""]
detail:
author:
producer:

createdAt / updatedAt

## 分类词库约定（已定）

categories / style / 体裁 / tags 均为「预设词库点选 + 可当场扩充」：

- **categories**：内容形态（book: 文本/漫画…；video: 动漫/电影/剧集/综艺/纪录片…）
- **style**：画风/美学风格（日系/英伦风/西幻/国风/美墨…）
- **体裁**：出版形态，仅 book（名著/经典/轻小说/文学/出版/网文）
- **tags**：完全自由标签（SLG、Gal…）

词库里没有的词可当场添加，新词入库、下次复用；**词库本身是存档数据的一部分**，随存档迁移。

## 字段本地化备忘（待打磨）

- game 的"开始连载时间/连载状态"应为"发售日期/是否仍在更新"；各类型的时间与连载字段名应随类型本地化。
- audio 缺内容量字段（专辑曲目数/广播剧集数）——audio 暂缓，届时再补。
- characters 用途待约定：检索维度 or 喜爱角色标记？