# logs design // 记录数据库模型设计

id
workId
rating // 评分 1-10（可空）
comment // 记录（非空，长短不限）
date // 记录时间（自动生成）

createdAt / updatedAt

## 定位（已定）

- **log 是"有感而发"的日记**：没话说就不建 log（评分也等有话时一起写），comment 因此非空。
- date 为录入时间，自动生成；**补录场景暂不考虑**（未来有需求再加可手填的"经历日期"）。
- 一作多条：追更短记、通关总评、二周目感想都是各自的 log。