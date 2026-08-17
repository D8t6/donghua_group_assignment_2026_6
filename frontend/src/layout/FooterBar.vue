<template>
  <footer class="footer">
    <div class="container footer-inner">
      <div class="footer-links">
        <div class="footer-col" v-for="col in linkColumns" :key="col.title">
          <h4>{{ col.title }}</h4>
          <a v-for="link in col.links" :key="link" href="javascript:;">{{ link }}</a>
        </div>
      </div>
      <div class="footer-bottom">
        <p>Shopper 电商平台 &copy; 2025 - 实验教学项目</p>
        <p class="footer-meta">基于 Spring Boot + Vue 3 构建 &nbsp;|&nbsp; 数据本地化存储 &nbsp;|&nbsp; 支持多端移植</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const linkColumns = [
  {
    title: '购物指南',
    links: ['购物流程', '会员介绍', '常见问题', '联系客服']
  },
  {
    title: '配送方式',
    links: ['上门自提', '快递运输', '配送服务', '配送范围']
  },
  {
    title: '售后服务',
    links: ['退换货政策', '退换货流程', '价格保护', '投诉建议']
  },
  {
    title: '特色服务',
    links: ['新品首发', '限时秒杀', '品牌闪购', '积分商城']
  }
]
</script>

<style scoped lang="scss">
.footer {
  background: #2c2c2c;
  color: #ccc;
  margin-top: 40px;
}

.footer-inner {
  padding: 40px 20px;
}

.footer-links {
  display: flex;
  justify-content: space-between;
  padding-bottom: 30px;
  border-bottom: 1px solid #444;
  margin-bottom: 20px;
}

.footer-col {
  display: flex;
  flex-direction: column;
  gap: 8px;

  h4 {
    color: white;
    font-size: 1rem;
    margin-bottom: 8px;
  }

  a {
    color: #999;
    font-size: 0.85rem;
    cursor: pointer;

    &:hover {
      color: white;
    }
  }
}

.footer-bottom {
  text-align: center;
  font-size: 0.85rem;

  p {
    margin: 4px 0;
  }
}

.footer-meta {
  color: #666;
  font-size: 0.8rem;
}
</style>
