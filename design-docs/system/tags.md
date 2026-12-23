# tags system design // 项目标签分类系统设计

## categories // 作品类型

1. 'categories' 可以在 'admin panel' 中，和 'add work' 时创建
2. 'categories' 只能在 'admin panel' 中，且没有任何 'work' 使用时，被删除

## style // 作品风格

1. 'style' 可以在 'admin panel' 中，和 'add work' 时创建
2. 'style' 只能在 'admin panel' 中，且没有任何 'work' 使用时，被删除

## genre // 体裁/出版形态

1. 'genre' 可以在 'admin panel' 中，和 'add work' 时创建
2. 'genre' 只能在 'admin panel' 中，且没有任何 'work' 使用时，被删除

## tag // 标签

### SP tag // 特殊标签

1. 系统自带部分特殊标签,比如:["SFW", "NSFW", "R18", ""]
2. 用户可以在 'admin panel' 对 'SP tag'(除了系统自带的) 进行 '增加改查' 操作和修改 'SP tag' 的颜色(绿、红、橙、黄、粉、蓝、紫)的操作

### tag // 普通标签

1. 'tag' 颜色为灰，且不能更改
2. 'tag' 可以在 'admin panel' 中，和 'add work' 时创建
3. 'tag' 只能在 'admin panel' 中，且没有任何 'work' 使用时，被删除

