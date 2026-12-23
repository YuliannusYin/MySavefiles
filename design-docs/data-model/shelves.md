# shelves design // 评论数据库模型设计 # 存状态 记录层

id
workId
status // want|doing|done|abandoned
remark // 备注
firstAt // work 第一次进入 shelf 的时间
finalAt // work 的 status 最新的修改时间

## 在架语义（已定）

- **在架 ⇔ 有 status**：给作品设置 status 即入架；清空 status 即下架——没有"移除"操作。
- 下架后作品退回纯档案，保留在 work 中；弃坑（abandoned）是正常状态，留在架上。
- **删除保护**：在架作品不可从 work 删除，需先下架再删。
- 下架即删除 shelf 条目，再次入架 firstAt 重新计（简化约定；若在意"结缘时间"，未来可改为保留首次 firstAt）。
