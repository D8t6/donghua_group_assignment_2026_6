if (typeof Promise !== "undefined" && !Promise.prototype.finally) {
  Promise.prototype.finally = function(callback) {
    const promise = this.constructor;
    return this.then(
      (value) => promise.resolve(callback()).then(() => value),
      (reason) => promise.resolve(callback()).then(() => {
        throw reason;
      })
    );
  };
}
;
if (typeof uni !== "undefined" && uni && uni.requireGlobal) {
  const global2 = uni.requireGlobal();
  ArrayBuffer = global2.ArrayBuffer;
  Int8Array = global2.Int8Array;
  Uint8Array = global2.Uint8Array;
  Uint8ClampedArray = global2.Uint8ClampedArray;
  Int16Array = global2.Int16Array;
  Uint16Array = global2.Uint16Array;
  Int32Array = global2.Int32Array;
  Uint32Array = global2.Uint32Array;
  Float32Array = global2.Float32Array;
  Float64Array = global2.Float64Array;
  BigInt64Array = global2.BigInt64Array;
  BigUint64Array = global2.BigUint64Array;
}
;
if (uni.restoreGlobal) {
  uni.restoreGlobal(Vue, weex, plus, setTimeout, clearTimeout, setInterval, clearInterval);
}
(function(vue) {
  "use strict";
  const ON_SHOW = "onShow";
  const ON_HIDE = "onHide";
  const ON_LAUNCH = "onLaunch";
  const ON_LOAD = "onLoad";
  const ON_PULL_DOWN_REFRESH = "onPullDownRefresh";
  function formatAppLog(type, filename, ...args) {
    if (uni.__log__) {
      uni.__log__(type, filename, ...args);
    } else {
      console[type].apply(console, [...args, filename]);
    }
  }
  const createLifeCycleHook = (lifecycle, flag = 0) => (hook, target = vue.getCurrentInstance()) => {
    if (vue.isInSSRComponentSetup)
      return;
    vue.injectHook(lifecycle, hook, target);
  };
  const onShow = /* @__PURE__ */ createLifeCycleHook(
    ON_SHOW,
    2
    /* HookFlags.PAGE */
  );
  const onHide = /* @__PURE__ */ createLifeCycleHook(
    ON_HIDE,
    2
    /* HookFlags.PAGE */
  );
  const onLaunch = /* @__PURE__ */ createLifeCycleHook(
    ON_LAUNCH,
    1
    /* HookFlags.APP */
  );
  const onLoad = /* @__PURE__ */ createLifeCycleHook(
    ON_LOAD,
    2
    /* HookFlags.PAGE */
  );
  const onPullDownRefresh = /* @__PURE__ */ createLifeCycleHook(
    ON_PULL_DOWN_REFRESH,
    2
    /* HookFlags.PAGE */
  );
  const _sfc_main$G = /* @__PURE__ */ vue.defineComponent({
    __name: "SearchBar",
    props: {
      modelValue: { type: String, default: "" },
      placeholder: { type: String, default: "搜索商品" },
      showAction: { type: Boolean, default: true }
    },
    emits: ["update:modelValue", "focus", "search"],
    setup(__props, { expose: __expose, emit: __emit }) {
      __expose();
      const props = __props;
      const emit = __emit;
      const handleInput = (e) => {
        emit("update:modelValue", e.detail.value);
      };
      const handleConfirm = () => {
        emit("search", props.modelValue);
      };
      const handleClear = () => {
        emit("update:modelValue", "");
        emit("search", "");
      };
      const __returned__ = { props, emit, handleInput, handleConfirm, handleClear };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  const _export_sfc = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
      target[key] = val;
    }
    return target;
  };
  function _sfc_render$F(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "search-bar" }, [
      vue.createElementVNode("view", {
        class: "search-input-wrapper",
        onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("focus"))
      }, [
        vue.createElementVNode("text", { class: "search-icon" }, "🔍"),
        vue.createElementVNode("input", {
          class: "search-input",
          type: "text",
          value: $props.modelValue,
          placeholder: $props.placeholder,
          "confirm-type": "search",
          onInput: $setup.handleInput,
          onConfirm: $setup.handleConfirm
        }, null, 40, ["value", "placeholder"]),
        $props.modelValue ? (vue.openBlock(), vue.createElementBlock("text", {
          key: 0,
          class: "clear-icon",
          onClick: vue.withModifiers($setup.handleClear, ["stop"])
        }, "✕")) : vue.createCommentVNode("v-if", true)
      ]),
      $props.showAction ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "search-action",
        onClick: $setup.handleConfirm
      }, [
        vue.createElementVNode("text", { class: "action-text" }, "搜索")
      ])) : vue.createCommentVNode("v-if", true)
    ]);
  }
  const SearchBar = /* @__PURE__ */ _export_sfc(_sfc_main$G, [["render", _sfc_render$F], ["__scopeId", "data-v-291f2c8f"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/components/base/SearchBar.vue"]]);
  const defaultSrc = "/static/images/placeholder.png";
  const _sfc_main$F = /* @__PURE__ */ vue.defineComponent({
    __name: "ImageWithFallback",
    props: {
      src: { type: String, default: "" },
      mode: { type: String, default: "aspectFill" },
      width: { type: String, default: "100%" },
      height: { type: String, default: "100%" },
      bgColor: { type: String, default: "#f8f8f8" }
    },
    setup(__props, { expose: __expose }) {
      __expose();
      const props = __props;
      const hasError = vue.ref(false);
      const finalSrc = vue.computed(() => {
        if (hasError.value || !props.src) {
          return defaultSrc;
        }
        return props.src;
      });
      const imageStyle = vue.computed(() => ({
        width: props.width,
        height: props.height,
        backgroundColor: props.bgColor
      }));
      const handleError2 = () => {
        hasError.value = true;
      };
      const __returned__ = { props, hasError, defaultSrc, finalSrc, imageStyle, handleError: handleError2 };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$E(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("image", {
      class: "image",
      src: $setup.finalSrc,
      mode: $props.mode,
      style: vue.normalizeStyle($setup.imageStyle),
      onError: $setup.handleError
    }, null, 44, ["src", "mode"]);
  }
  const ImageWithFallback = /* @__PURE__ */ _export_sfc(_sfc_main$F, [["render", _sfc_render$E], ["__scopeId", "data-v-3016a344"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/components/base/ImageWithFallback.vue"]]);
  const _sfc_main$E = /* @__PURE__ */ vue.defineComponent({
    __name: "BannerSwiper",
    props: {
      banners: { type: Array, default: () => [] }
    },
    emits: ["tap"],
    setup(__props, { expose: __expose }) {
      __expose();
      const __returned__ = { ImageWithFallback };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$D(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("swiper", {
      class: "banner-swiper",
      "indicator-dots": true,
      autoplay: true,
      interval: 4e3,
      circular: ""
    }, [
      (vue.openBlock(true), vue.createElementBlock(
        vue.Fragment,
        null,
        vue.renderList($props.banners, (banner, i) => {
          return vue.openBlock(), vue.createElementBlock("swiper-item", {
            key: i,
            onClick: ($event) => _ctx.$emit("tap", banner)
          }, [
            vue.createVNode($setup["ImageWithFallback"], {
              class: "banner-image",
              src: banner.image,
              mode: "aspectFill",
              width: "100%",
              height: "320rpx"
            }, null, 8, ["src"])
          ], 8, ["onClick"]);
        }),
        128
        /* KEYED_FRAGMENT */
      ))
    ]);
  }
  const BannerSwiper = /* @__PURE__ */ _export_sfc(_sfc_main$E, [["render", _sfc_render$D], ["__scopeId", "data-v-86f5f8c3"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/components/business/BannerSwiper.vue"]]);
  const _sfc_main$D = /* @__PURE__ */ vue.defineComponent({
    __name: "CategoryGrid",
    props: {
      categories: { type: Array, default: () => [] }
    },
    emits: ["categoryTap"],
    setup(__props, { expose: __expose }) {
      __expose();
      const iconColors = ["#E1251B", "#FF6A00", "#00B578", "#2575FC", "#6A11CB", "#11998E", "#FF4081", "#FFB300"];
      const __returned__ = { iconColors };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$C(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "category-grid" }, [
      (vue.openBlock(true), vue.createElementBlock(
        vue.Fragment,
        null,
        vue.renderList($props.categories, (cat, i) => {
          return vue.openBlock(), vue.createElementBlock("view", {
            key: i,
            class: "category-item",
            onClick: ($event) => _ctx.$emit("categoryTap", cat)
          }, [
            vue.createElementVNode(
              "view",
              {
                class: "category-icon",
                style: vue.normalizeStyle({ background: $setup.iconColors[i % $setup.iconColors.length] })
              },
              [
                vue.createElementVNode(
                  "text",
                  { class: "icon-text" },
                  vue.toDisplayString(cat.name.charAt(0)),
                  1
                  /* TEXT */
                )
              ],
              4
              /* STYLE */
            ),
            vue.createElementVNode(
              "text",
              { class: "category-name" },
              vue.toDisplayString(cat.name),
              1
              /* TEXT */
            )
          ], 8, ["onClick"]);
        }),
        128
        /* KEYED_FRAGMENT */
      ))
    ]);
  }
  const CategoryGrid = /* @__PURE__ */ _export_sfc(_sfc_main$D, [["render", _sfc_render$C], ["__scopeId", "data-v-0b7507f1"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/components/business/CategoryGrid.vue"]]);
  const _sfc_main$C = /* @__PURE__ */ vue.defineComponent({
    __name: "MyTag",
    props: {
      text: { type: String, default: "" },
      type: { type: String, default: "primary" },
      // primary, hot, new, seckill
      size: { type: String, default: "small" }
      // small, medium
    },
    setup(__props, { expose: __expose }) {
      __expose();
      const __returned__ = {};
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$B(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "view",
      {
        class: vue.normalizeClass(["tag", [$props.type, $props.size]])
      },
      [
        vue.createElementVNode(
          "text",
          { class: "tag-text" },
          vue.toDisplayString($props.text),
          1
          /* TEXT */
        )
      ],
      2
      /* CLASS */
    );
  }
  const MyTag = /* @__PURE__ */ _export_sfc(_sfc_main$C, [["render", _sfc_render$B], ["__scopeId", "data-v-663dfade"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/components/base/MyTag.vue"]]);
  const _sfc_main$B = /* @__PURE__ */ vue.defineComponent({
    __name: "MyPrice",
    props: {
      price: { type: Number, default: 0 },
      originalPrice: { type: Number, default: 0 },
      size: { type: String, default: "normal" }
      // small, normal, large
    },
    setup(__props, { expose: __expose }) {
      __expose();
      const props = __props;
      const integerPart = vue.computed(() => {
        const parts = props.price.toFixed(2).split(".");
        return parts[0];
      });
      const decimalPart = vue.computed(() => {
        const parts = props.price.toFixed(2).split(".");
        return parts[1];
      });
      const __returned__ = { props, integerPart, decimalPart };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$A(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "price-container" }, [
      vue.createElementVNode("text", { class: "price-symbol" }, "¥"),
      vue.createElementVNode(
        "text",
        { class: "price-value" },
        vue.toDisplayString($setup.integerPart),
        1
        /* TEXT */
      ),
      vue.createElementVNode(
        "text",
        { class: "price-decimal" },
        "." + vue.toDisplayString($setup.decimalPart),
        1
        /* TEXT */
      ),
      $props.originalPrice ? (vue.openBlock(), vue.createElementBlock(
        "text",
        {
          key: 0,
          class: "original-price"
        },
        "¥" + vue.toDisplayString($props.originalPrice),
        1
        /* TEXT */
      )) : vue.createCommentVNode("v-if", true)
    ]);
  }
  const MyPrice = /* @__PURE__ */ _export_sfc(_sfc_main$B, [["render", _sfc_render$A], ["__scopeId", "data-v-c05d53fe"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/components/base/MyPrice.vue"]]);
  const _sfc_main$A = /* @__PURE__ */ vue.defineComponent({
    __name: "MyStars",
    props: {
      rating: { type: Number, default: 0 },
      showText: { type: Boolean, default: false }
    },
    setup(__props, { expose: __expose }) {
      __expose();
      const __returned__ = {};
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$z(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "stars-container" }, [
      (vue.openBlock(), vue.createElementBlock(
        vue.Fragment,
        null,
        vue.renderList(5, (i) => {
          return vue.createElementVNode(
            "text",
            {
              key: i,
              class: vue.normalizeClass(["star", { active: i <= $props.rating }])
            },
            "★",
            2
            /* CLASS */
          );
        }),
        64
        /* STABLE_FRAGMENT */
      )),
      $props.showText ? (vue.openBlock(), vue.createElementBlock(
        "text",
        {
          key: 0,
          class: "rating-text"
        },
        vue.toDisplayString($props.rating.toFixed(1)),
        1
        /* TEXT */
      )) : vue.createCommentVNode("v-if", true)
    ]);
  }
  const MyStars = /* @__PURE__ */ _export_sfc(_sfc_main$A, [["render", _sfc_render$z], ["__scopeId", "data-v-e5792463"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/components/base/MyStars.vue"]]);
  const _sfc_main$z = /* @__PURE__ */ vue.defineComponent({
    __name: "ProductCard",
    props: {
      product: { type: Object, required: true }
    },
    setup(__props, { expose: __expose }) {
      __expose();
      const props = __props;
      const handleTap = () => {
        uni.navigateTo({ url: `/pagesA/product/detail?id=${props.product.id}` });
      };
      const __returned__ = { props, handleTap, ImageWithFallback, MyTag, MyPrice, MyStars };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$y(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", {
      class: "product-card",
      onClick: $setup.handleTap
    }, [
      vue.createVNode($setup["ImageWithFallback"], {
        class: "product-image",
        src: $props.product.mainImage,
        mode: "aspectFill",
        width: "100%",
        height: "340rpx"
      }, null, 8, ["src"]),
      vue.createElementVNode("view", { class: "product-info" }, [
        $props.product.tags && $props.product.tags.length ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "product-tags"
        }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($props.product.tags.slice(0, 2), (tag, i) => {
              return vue.openBlock(), vue.createBlock($setup["MyTag"], {
                key: i,
                text: tag,
                type: "hot",
                size: "small"
              }, null, 8, ["text"]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])) : vue.createCommentVNode("v-if", true),
        vue.createElementVNode(
          "text",
          { class: "product-name ellipsis-2" },
          vue.toDisplayString($props.product.name),
          1
          /* TEXT */
        ),
        vue.createElementVNode("view", { class: "product-price-row" }, [
          vue.createVNode($setup["MyPrice"], {
            price: $props.product.price || 0
          }, null, 8, ["price"]),
          $props.product.originalPrice ? (vue.openBlock(), vue.createElementBlock(
            "text",
            {
              key: 0,
              class: "original-price"
            },
            "¥" + vue.toDisplayString($props.product.originalPrice),
            1
            /* TEXT */
          )) : vue.createCommentVNode("v-if", true)
        ]),
        vue.createElementVNode("view", { class: "product-meta" }, [
          vue.createElementVNode(
            "text",
            { class: "sales" },
            "已售" + vue.toDisplayString($props.product.sales || 0) + "件",
            1
            /* TEXT */
          ),
          vue.createVNode($setup["MyStars"], {
            rating: $props.product.rating || 0,
            "show-text": true
          }, null, 8, ["rating"])
        ])
      ])
    ]);
  }
  const ProductCard = /* @__PURE__ */ _export_sfc(_sfc_main$z, [["render", _sfc_render$y], ["__scopeId", "data-v-27404d92"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/components/business/ProductCard.vue"]]);
  const BASE_URL = "/api";
  function getToken(url) {
    if (url.includes("/seller/")) {
      return uni.getStorageSync("sellerToken") || "";
    }
    if (url.includes("/admin/")) {
      return uni.getStorageSync("adminToken") || "";
    }
    return uni.getStorageSync("token") || "";
  }
  function request(options) {
    const { url, method = "GET", data, header = {}, loading = true, showError = true } = options;
    if (loading) {
      uni.showLoading({ title: "加载中...", mask: true });
    }
    return new Promise((resolve, reject) => {
      const token = getToken(url);
      uni.request({
        url: `${BASE_URL}${url}`,
        method,
        data,
        header: {
          "Content-Type": "application/json",
          ...token ? { Authorization: `Bearer ${token}` } : {},
          ...header
        },
        success: (res) => {
          if (loading)
            uni.hideLoading();
          const statusCode = res.statusCode;
          const responseData = res.data;
          if (statusCode >= 200 && statusCode < 300) {
            if (responseData.code === 200 || responseData.code === 0) {
              resolve(responseData.data);
            } else if (responseData.code === 401) {
              uni.removeStorageSync("token");
              uni.removeStorageSync("sellerToken");
              uni.removeStorageSync("adminToken");
              uni.reLaunch({ url: "/pages/login/login" });
              reject(new Error("登录已过期"));
            } else if (responseData.code === 404) {
              if (showError) {
                uni.showToast({ title: responseData.msg || "商品不存在", icon: "none" });
              }
              reject(new Error(responseData.msg || "商品不存在"));
            } else {
              if (showError) {
                uni.showToast({ title: responseData.msg || "请求失败", icon: "none" });
              }
              reject(new Error(responseData.msg));
            }
          } else {
            uni.removeStorageSync("token");
            uni.removeStorageSync("sellerToken");
            uni.removeStorageSync("adminToken");
            uni.reLaunch({ url: "/pages/login/login" });
            if (showError) {
              uni.showToast({ title: `请求失败(${statusCode})`, icon: "none" });
            }
            reject(new Error(`HTTP ${statusCode}`));
          }
        },
        fail: (err) => {
          if (loading)
            uni.hideLoading();
          if (showError) {
            uni.showToast({ title: "网络异常", icon: "none" });
          }
          reject(err);
        }
      });
    });
  }
  const http = {
    get: (url, data, options) => request({ url, method: "GET", data, ...options }),
    post: (url, data, options) => request({ url, method: "POST", data, ...options }),
    put: (url, data, options) => request({ url, method: "PUT", data, ...options }),
    delete: (url, data, options) => request({ url, method: "DELETE", data, ...options })
  };
  function getHotProducts() {
    return http.get("/product/hot");
  }
  function getNewProducts() {
    return http.get("/product/new");
  }
  function getSeckillProducts() {
    return http.get("/product/seckill");
  }
  function getProductList(params) {
    return http.get("/product/list", params);
  }
  function getProductDetail(id) {
    return http.get(`/product/${id}`);
  }
  function searchProducts(keyword) {
    return http.get("/product/search", { keyword });
  }
  function useProduct() {
    const hotProducts = vue.ref([]);
    const newProducts = vue.ref([]);
    const seckillProducts = vue.ref([]);
    const productList = vue.ref([]);
    const searchResult = vue.ref([]);
    const loading = vue.ref(false);
    async function fetchHotProducts() {
      loading.value = true;
      try {
        hotProducts.value = await getHotProducts();
      } catch (e) {
        formatAppLog("error", "at composables/useProduct.ts:18", "获取热门商品失败", e);
      } finally {
        loading.value = false;
      }
    }
    async function fetchNewProducts() {
      loading.value = true;
      try {
        newProducts.value = await getNewProducts();
      } catch (e) {
        formatAppLog("error", "at composables/useProduct.ts:29", "获取新品失败", e);
      } finally {
        loading.value = false;
      }
    }
    async function fetchSeckillProducts() {
      loading.value = true;
      try {
        seckillProducts.value = await getSeckillProducts();
      } catch (e) {
        formatAppLog("error", "at composables/useProduct.ts:40", "获取秒杀商品失败", e);
      } finally {
        loading.value = false;
      }
    }
    async function fetchProductList(params) {
      loading.value = true;
      try {
        productList.value = await getProductList(params);
      } catch (e) {
        formatAppLog("error", "at composables/useProduct.ts:51", "获取商品列表失败", e);
      } finally {
        loading.value = false;
      }
    }
    async function search(keyword) {
      loading.value = true;
      try {
        searchResult.value = await searchProducts(keyword);
      } catch (e) {
        formatAppLog("error", "at composables/useProduct.ts:62", "搜索失败", e);
      } finally {
        loading.value = false;
      }
    }
    return {
      hotProducts,
      newProducts,
      seckillProducts,
      productList,
      searchResult,
      loading,
      fetchHotProducts,
      fetchNewProducts,
      fetchSeckillProducts,
      fetchProductList,
      search
    };
  }
  function getCategoryTree() {
    return http.get("/category/tree");
  }
  const _sfc_main$y = /* @__PURE__ */ vue.defineComponent({
    __name: "home",
    setup(__props, { expose: __expose }) {
      __expose();
      const searchKeyword = vue.ref("");
      const banners = vue.ref([
        { id: 1, image: "https://picsum.photos/seed/banner1/750/300", link: "/pagesA/product/list?categoryId=1" },
        { id: 2, image: "https://picsum.photos/seed/banner2/750/300", link: "/pagesA/product/list?categoryId=2" }
      ]);
      const categories = vue.ref([]);
      const { hotProducts, newProducts, seckillProducts, fetchHotProducts, fetchNewProducts, fetchSeckillProducts } = useProduct();
      vue.onMounted(async () => {
        await Promise.all([
          fetchHotProducts(),
          fetchNewProducts(),
          fetchSeckillProducts(),
          loadCategories()
        ]);
      });
      onPullDownRefresh(async () => {
        try {
          await Promise.all([
            fetchHotProducts(),
            fetchNewProducts(),
            fetchSeckillProducts(),
            loadCategories()
          ]);
        } catch (e) {
          formatAppLog("error", "at pages/home/home.vue:103", "刷新失败", e);
        } finally {
          uni.stopPullDownRefresh();
        }
      });
      async function loadCategories() {
        try {
          categories.value = await getCategoryTree();
        } catch (e) {
          formatAppLog("error", "at pages/home/home.vue:114", "获取分类失败", e);
        }
      }
      function handleSearch() {
        if (searchKeyword.value.trim()) {
          uni.navigateTo({ url: `/pagesA/product/list?keyword=${searchKeyword.value}` });
        }
      }
      function handleBannerTap(banner) {
        if (banner.link) {
          uni.navigateTo({ url: banner.link });
        }
      }
      function handleCategoryTap(category) {
        uni.navigateTo({ url: `/pagesA/product/list?categoryId=${category.id}` });
      }
      function goMore(type) {
        uni.navigateTo({ url: `/pagesA/product/list?sort=${type}` });
      }
      const __returned__ = { searchKeyword, banners, categories, hotProducts, newProducts, seckillProducts, fetchHotProducts, fetchNewProducts, fetchSeckillProducts, loadCategories, handleSearch, handleBannerTap, handleCategoryTap, goMore, SearchBar, BannerSwiper, CategoryGrid, ProductCard };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$x(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "home-page" }, [
      vue.createElementVNode("view", { class: "search-section" }, [
        vue.createVNode($setup["SearchBar"], {
          modelValue: $setup.searchKeyword,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.searchKeyword = $event),
          onSearch: $setup.handleSearch
        }, null, 8, ["modelValue"])
      ]),
      vue.createElementVNode("view", { class: "banner-section" }, [
        vue.createVNode($setup["BannerSwiper"], {
          banners: $setup.banners,
          onClick: $setup.handleBannerTap
        }, null, 8, ["banners"])
      ]),
      $setup.seckillProducts.length > 0 ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "section seckill-section"
      }, [
        vue.createElementVNode("view", { class: "section-header" }, [
          vue.createElementVNode("text", { class: "section-title seckill-title" }, "限时秒杀"),
          vue.createElementVNode("text", { class: "seckill-countdown" }, "抢购中")
        ]),
        vue.createElementVNode("scroll-view", {
          "scroll-x": "",
          class: "product-scroll"
        }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($setup.seckillProducts, (item) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                key: item.id,
                class: "scroll-item"
              }, [
                vue.createVNode($setup["ProductCard"], { product: item }, null, 8, ["product"])
              ]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])
      ])) : vue.createCommentVNode("v-if", true),
      vue.createElementVNode("view", { class: "category-section" }, [
        vue.createVNode($setup["CategoryGrid"], {
          categories: $setup.categories,
          onCategoryTap: $setup.handleCategoryTap
        }, null, 8, ["categories"])
      ]),
      vue.createElementVNode("view", { class: "section" }, [
        vue.createElementVNode("view", { class: "section-header" }, [
          vue.createElementVNode("text", { class: "section-title" }, "热门商品"),
          vue.createElementVNode("text", {
            class: "section-more",
            onClick: _cache[1] || (_cache[1] = ($event) => $setup.goMore("hot"))
          }, "查看更多 >")
        ]),
        vue.createElementVNode("scroll-view", {
          "scroll-x": "",
          class: "product-scroll"
        }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($setup.hotProducts, (item) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                key: item.id,
                class: "scroll-item"
              }, [
                vue.createVNode($setup["ProductCard"], { product: item }, null, 8, ["product"])
              ]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])
      ]),
      vue.createElementVNode("view", { class: "section" }, [
        vue.createElementVNode("view", { class: "section-header" }, [
          vue.createElementVNode("text", { class: "section-title" }, "新品推荐"),
          vue.createElementVNode("text", {
            class: "section-more",
            onClick: _cache[2] || (_cache[2] = ($event) => $setup.goMore("new"))
          }, "查看更多 >")
        ]),
        vue.createElementVNode("view", { class: "product-grid" }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($setup.newProducts, (item) => {
              return vue.openBlock(), vue.createBlock($setup["ProductCard"], {
                key: item.id,
                product: item
              }, null, 8, ["product"]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])
      ])
    ]);
  }
  const PagesHomeHome = /* @__PURE__ */ _export_sfc(_sfc_main$y, [["render", _sfc_render$x], ["__scopeId", "data-v-0cd09a48"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/pages/home/home.vue"]]);
  const _sfc_main$x = /* @__PURE__ */ vue.defineComponent({
    __name: "MyEmpty",
    props: {
      text: { type: String, default: "暂无数据" },
      showAction: { type: Boolean, default: false },
      actionText: { type: String, default: "去看看" }
    },
    emits: ["action"],
    setup(__props, { expose: __expose }) {
      __expose();
      const __returned__ = {};
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$w(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "empty-container" }, [
      vue.createElementVNode("view", { class: "empty-icon" }, [
        vue.createElementVNode("text", { class: "empty-emoji" }, "📭")
      ]),
      vue.createElementVNode(
        "text",
        { class: "empty-text" },
        vue.toDisplayString($props.text),
        1
        /* TEXT */
      ),
      $props.showAction ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "empty-action",
        onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("action"))
      }, [
        vue.createElementVNode(
          "text",
          { class: "empty-action-text" },
          vue.toDisplayString($props.actionText),
          1
          /* TEXT */
        )
      ])) : vue.createCommentVNode("v-if", true)
    ]);
  }
  const MyEmpty = /* @__PURE__ */ _export_sfc(_sfc_main$x, [["render", _sfc_render$w], ["__scopeId", "data-v-37d761b5"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/components/base/MyEmpty.vue"]]);
  const _sfc_main$w = /* @__PURE__ */ vue.defineComponent({
    __name: "category",
    setup(__props, { expose: __expose }) {
      __expose();
      const searchKeyword = vue.ref("");
      const categories = vue.ref([]);
      const currentCategoryId = vue.ref(null);
      const products = vue.ref([]);
      vue.onMounted(async () => {
        try {
          categories.value = await getCategoryTree();
          if (categories.value.length > 0) {
            selectCategory(categories.value[0]);
          }
        } catch (e) {
          formatAppLog("error", "at pages/category/category.vue:56", "获取分类失败", e);
        }
      });
      vue.watch(currentCategoryId, async (id) => {
        if (id) {
          try {
            products.value = await getProductList({ categoryId: id });
          } catch (e) {
            formatAppLog("error", "at pages/category/category.vue:65", "获取商品失败", e);
            products.value = [];
          }
        }
      });
      function selectCategory(cat) {
        currentCategoryId.value = cat.id;
      }
      function handleSearch() {
        if (searchKeyword.value.trim()) {
          uni.navigateTo({ url: `/pagesA/product/list?keyword=${searchKeyword.value}` });
        }
      }
      const __returned__ = { searchKeyword, categories, currentCategoryId, products, selectCategory, handleSearch, SearchBar, MyEmpty, ProductCard };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$v(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "category-page" }, [
      vue.createElementVNode("view", { class: "search-section" }, [
        vue.createVNode($setup["SearchBar"], {
          modelValue: $setup.searchKeyword,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.searchKeyword = $event),
          onSearch: $setup.handleSearch
        }, null, 8, ["modelValue"])
      ]),
      vue.createElementVNode("view", { class: "category-content" }, [
        vue.createElementVNode("scroll-view", {
          "scroll-y": "",
          class: "category-list"
        }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($setup.categories, (cat, i) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                key: i,
                class: vue.normalizeClass(["category-item", { active: $setup.currentCategoryId === cat.id }]),
                onClick: ($event) => $setup.selectCategory(cat)
              }, [
                vue.createElementVNode(
                  "text",
                  { class: "category-name" },
                  vue.toDisplayString(cat.name),
                  1
                  /* TEXT */
                )
              ], 10, ["onClick"]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ]),
        vue.createElementVNode("scroll-view", {
          "scroll-y": "",
          class: "product-list"
        }, [
          $setup.products.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 0,
            class: "empty"
          }, [
            vue.createVNode($setup["MyEmpty"], { text: "暂无商品" })
          ])) : (vue.openBlock(), vue.createElementBlock("view", {
            key: 1,
            class: "product-grid"
          }, [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($setup.products, (item) => {
                return vue.openBlock(), vue.createBlock($setup["ProductCard"], {
                  key: item.id,
                  product: item
                }, null, 8, ["product"]);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ]))
        ])
      ])
    ]);
  }
  const PagesCategoryCategory = /* @__PURE__ */ _export_sfc(_sfc_main$w, [["render", _sfc_render$v], ["__scopeId", "data-v-4046d630"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/pages/category/category.vue"]]);
  const _sfc_main$v = /* @__PURE__ */ vue.defineComponent({
    __name: "CartItem",
    props: {
      item: { type: Object, required: true },
      editing: { type: Boolean, default: false }
    },
    emits: ["toggleSelect", "increase", "decrease", "delete"],
    setup(__props, { expose: __expose }) {
      __expose();
      const __returned__ = { MyPrice };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$u(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "cart-item" }, [
      vue.createElementVNode("view", {
        class: "checkbox-wrapper",
        onClick: _cache[0] || (_cache[0] = ($event) => _ctx.$emit("toggleSelect"))
      }, [
        vue.createElementVNode(
          "view",
          {
            class: vue.normalizeClass(["checkbox", { checked: $props.item.selected }])
          },
          [
            $props.item.selected ? (vue.openBlock(), vue.createElementBlock("text", {
              key: 0,
              class: "check-icon"
            }, "✓")) : vue.createCommentVNode("v-if", true)
          ],
          2
          /* CLASS */
        )
      ]),
      vue.createElementVNode("image", {
        class: "item-image",
        src: $props.item.image,
        mode: "aspectFill"
      }, null, 8, ["src"]),
      vue.createElementVNode("view", { class: "item-info" }, [
        vue.createElementVNode(
          "text",
          { class: "item-name ellipsis-2" },
          vue.toDisplayString($props.item.productName),
          1
          /* TEXT */
        ),
        vue.createElementVNode(
          "text",
          { class: "item-spec" },
          vue.toDisplayString($props.item.spec),
          1
          /* TEXT */
        ),
        vue.createElementVNode("view", { class: "item-bottom" }, [
          vue.createVNode($setup["MyPrice"], {
            price: $props.item.price
          }, null, 8, ["price"]),
          $props.editing ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 0,
            class: "delete-action",
            onClick: _cache[1] || (_cache[1] = ($event) => _ctx.$emit("delete"))
          }, [
            vue.createElementVNode("text", { class: "delete-action-text" }, "删除")
          ])) : (vue.openBlock(), vue.createElementBlock("view", {
            key: 1,
            class: "quantity-control"
          }, [
            vue.createElementVNode("view", {
              class: "qty-btn",
              onClick: _cache[2] || (_cache[2] = ($event) => _ctx.$emit("decrease"))
            }, [
              vue.createElementVNode("text", null, "-")
            ]),
            vue.createElementVNode(
              "text",
              { class: "qty-value" },
              vue.toDisplayString($props.item.quantity),
              1
              /* TEXT */
            ),
            vue.createElementVNode("view", {
              class: "qty-btn",
              onClick: _cache[3] || (_cache[3] = ($event) => _ctx.$emit("increase"))
            }, [
              vue.createElementVNode("text", null, "+")
            ])
          ]))
        ])
      ])
    ]);
  }
  const CartItem = /* @__PURE__ */ _export_sfc(_sfc_main$v, [["render", _sfc_render$u], ["__scopeId", "data-v-5cc21c5a"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/components/business/CartItem.vue"]]);
  function set$1(target, key, val) {
    if (Array.isArray(target)) {
      target.length = Math.max(target.length, key);
      target.splice(key, 1, val);
      return val;
    }
    target[key] = val;
    return val;
  }
  function del(target, key) {
    if (Array.isArray(target)) {
      target.splice(key, 1);
      return;
    }
    delete target[key];
  }
  function getDevtoolsGlobalHook() {
    return getTarget().__VUE_DEVTOOLS_GLOBAL_HOOK__;
  }
  function getTarget() {
    return typeof navigator !== "undefined" && typeof window !== "undefined" ? window : typeof globalThis !== "undefined" ? globalThis : {};
  }
  const isProxyAvailable = typeof Proxy === "function";
  const HOOK_SETUP = "devtools-plugin:setup";
  const HOOK_PLUGIN_SETTINGS_SET = "plugin:settings:set";
  let supported;
  let perf;
  function isPerformanceSupported() {
    var _a2;
    if (supported !== void 0) {
      return supported;
    }
    if (typeof window !== "undefined" && window.performance) {
      supported = true;
      perf = window.performance;
    } else if (typeof globalThis !== "undefined" && ((_a2 = globalThis.perf_hooks) === null || _a2 === void 0 ? void 0 : _a2.performance)) {
      supported = true;
      perf = globalThis.perf_hooks.performance;
    } else {
      supported = false;
    }
    return supported;
  }
  function now() {
    return isPerformanceSupported() ? perf.now() : Date.now();
  }
  class ApiProxy {
    constructor(plugin, hook) {
      this.target = null;
      this.targetQueue = [];
      this.onQueue = [];
      this.plugin = plugin;
      this.hook = hook;
      const defaultSettings = {};
      if (plugin.settings) {
        for (const id in plugin.settings) {
          const item = plugin.settings[id];
          defaultSettings[id] = item.defaultValue;
        }
      }
      const localSettingsSaveId = `__vue-devtools-plugin-settings__${plugin.id}`;
      let currentSettings = Object.assign({}, defaultSettings);
      try {
        const raw = localStorage.getItem(localSettingsSaveId);
        const data = JSON.parse(raw);
        Object.assign(currentSettings, data);
      } catch (e) {
      }
      this.fallbacks = {
        getSettings() {
          return currentSettings;
        },
        setSettings(value) {
          try {
            localStorage.setItem(localSettingsSaveId, JSON.stringify(value));
          } catch (e) {
          }
          currentSettings = value;
        },
        now() {
          return now();
        }
      };
      if (hook) {
        hook.on(HOOK_PLUGIN_SETTINGS_SET, (pluginId, value) => {
          if (pluginId === this.plugin.id) {
            this.fallbacks.setSettings(value);
          }
        });
      }
      this.proxiedOn = new Proxy({}, {
        get: (_target, prop) => {
          if (this.target) {
            return this.target.on[prop];
          } else {
            return (...args) => {
              this.onQueue.push({
                method: prop,
                args
              });
            };
          }
        }
      });
      this.proxiedTarget = new Proxy({}, {
        get: (_target, prop) => {
          if (this.target) {
            return this.target[prop];
          } else if (prop === "on") {
            return this.proxiedOn;
          } else if (Object.keys(this.fallbacks).includes(prop)) {
            return (...args) => {
              this.targetQueue.push({
                method: prop,
                args,
                resolve: () => {
                }
              });
              return this.fallbacks[prop](...args);
            };
          } else {
            return (...args) => {
              return new Promise((resolve) => {
                this.targetQueue.push({
                  method: prop,
                  args,
                  resolve
                });
              });
            };
          }
        }
      });
    }
    async setRealTarget(target) {
      this.target = target;
      for (const item of this.onQueue) {
        this.target.on[item.method](...item.args);
      }
      for (const item of this.targetQueue) {
        item.resolve(await this.target[item.method](...item.args));
      }
    }
  }
  function setupDevtoolsPlugin(pluginDescriptor, setupFn) {
    const descriptor = pluginDescriptor;
    const target = getTarget();
    const hook = getDevtoolsGlobalHook();
    const enableProxy = isProxyAvailable && descriptor.enableEarlyProxy;
    if (hook && (target.__VUE_DEVTOOLS_PLUGIN_API_AVAILABLE__ || !enableProxy)) {
      hook.emit(HOOK_SETUP, pluginDescriptor, setupFn);
    } else {
      const proxy = enableProxy ? new ApiProxy(descriptor, hook) : null;
      const list = target.__VUE_DEVTOOLS_PLUGINS__ = target.__VUE_DEVTOOLS_PLUGINS__ || [];
      list.push({
        pluginDescriptor: descriptor,
        setupFn,
        proxy
      });
      if (proxy) {
        setupFn(proxy.proxiedTarget);
      }
    }
  }
  /*!
   * pinia v2.3.1
   * (c) 2025 Eduardo San Martin Morote
   * @license MIT
   */
  let activePinia;
  const setActivePinia = (pinia2) => activePinia = pinia2;
  const piniaSymbol = Symbol("pinia");
  function isPlainObject(o) {
    return o && typeof o === "object" && Object.prototype.toString.call(o) === "[object Object]" && typeof o.toJSON !== "function";
  }
  var MutationType;
  (function(MutationType2) {
    MutationType2["direct"] = "direct";
    MutationType2["patchObject"] = "patch object";
    MutationType2["patchFunction"] = "patch function";
  })(MutationType || (MutationType = {}));
  const IS_CLIENT = typeof window !== "undefined";
  const _global = /* @__PURE__ */ (() => typeof window === "object" && window.window === window ? window : typeof self === "object" && self.self === self ? self : typeof global === "object" && global.global === global ? global : typeof globalThis === "object" ? globalThis : { HTMLElement: null })();
  function bom(blob, { autoBom = false } = {}) {
    if (autoBom && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(blob.type)) {
      return new Blob([String.fromCharCode(65279), blob], { type: blob.type });
    }
    return blob;
  }
  function download(url, name, opts) {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", url);
    xhr.responseType = "blob";
    xhr.onload = function() {
      saveAs(xhr.response, name, opts);
    };
    xhr.onerror = function() {
      console.error("could not download file");
    };
    xhr.send();
  }
  function corsEnabled(url) {
    const xhr = new XMLHttpRequest();
    xhr.open("HEAD", url, false);
    try {
      xhr.send();
    } catch (e) {
    }
    return xhr.status >= 200 && xhr.status <= 299;
  }
  function click(node) {
    try {
      node.dispatchEvent(new MouseEvent("click"));
    } catch (e) {
      const evt = document.createEvent("MouseEvents");
      evt.initMouseEvent("click", true, true, window, 0, 0, 0, 80, 20, false, false, false, false, 0, null);
      node.dispatchEvent(evt);
    }
  }
  const _navigator = typeof navigator === "object" ? navigator : { userAgent: "" };
  const isMacOSWebView = /* @__PURE__ */ (() => /Macintosh/.test(_navigator.userAgent) && /AppleWebKit/.test(_navigator.userAgent) && !/Safari/.test(_navigator.userAgent))();
  const saveAs = !IS_CLIENT ? () => {
  } : (
    // Use download attribute first if possible (#193 Lumia mobile) unless this is a macOS WebView or mini program
    typeof HTMLAnchorElement !== "undefined" && "download" in HTMLAnchorElement.prototype && !isMacOSWebView ? downloadSaveAs : (
      // Use msSaveOrOpenBlob as a second approach
      "msSaveOrOpenBlob" in _navigator ? msSaveAs : (
        // Fallback to using FileReader and a popup
        fileSaverSaveAs
      )
    )
  );
  function downloadSaveAs(blob, name = "download", opts) {
    const a = document.createElement("a");
    a.download = name;
    a.rel = "noopener";
    if (typeof blob === "string") {
      a.href = blob;
      if (a.origin !== location.origin) {
        if (corsEnabled(a.href)) {
          download(blob, name, opts);
        } else {
          a.target = "_blank";
          click(a);
        }
      } else {
        click(a);
      }
    } else {
      a.href = URL.createObjectURL(blob);
      setTimeout(function() {
        URL.revokeObjectURL(a.href);
      }, 4e4);
      setTimeout(function() {
        click(a);
      }, 0);
    }
  }
  function msSaveAs(blob, name = "download", opts) {
    if (typeof blob === "string") {
      if (corsEnabled(blob)) {
        download(blob, name, opts);
      } else {
        const a = document.createElement("a");
        a.href = blob;
        a.target = "_blank";
        setTimeout(function() {
          click(a);
        });
      }
    } else {
      navigator.msSaveOrOpenBlob(bom(blob, opts), name);
    }
  }
  function fileSaverSaveAs(blob, name, opts, popup) {
    popup = popup || open("", "_blank");
    if (popup) {
      popup.document.title = popup.document.body.innerText = "downloading...";
    }
    if (typeof blob === "string")
      return download(blob, name, opts);
    const force = blob.type === "application/octet-stream";
    const isSafari = /constructor/i.test(String(_global.HTMLElement)) || "safari" in _global;
    const isChromeIOS = /CriOS\/[\d]+/.test(navigator.userAgent);
    if ((isChromeIOS || force && isSafari || isMacOSWebView) && typeof FileReader !== "undefined") {
      const reader = new FileReader();
      reader.onloadend = function() {
        let url = reader.result;
        if (typeof url !== "string") {
          popup = null;
          throw new Error("Wrong reader.result type");
        }
        url = isChromeIOS ? url : url.replace(/^data:[^;]*;/, "data:attachment/file;");
        if (popup) {
          popup.location.href = url;
        } else {
          location.assign(url);
        }
        popup = null;
      };
      reader.readAsDataURL(blob);
    } else {
      const url = URL.createObjectURL(blob);
      if (popup)
        popup.location.assign(url);
      else
        location.href = url;
      popup = null;
      setTimeout(function() {
        URL.revokeObjectURL(url);
      }, 4e4);
    }
  }
  function toastMessage(message, type) {
    const piniaMessage = "🍍 " + message;
    if (typeof __VUE_DEVTOOLS_TOAST__ === "function") {
      __VUE_DEVTOOLS_TOAST__(piniaMessage, type);
    } else if (type === "error") {
      console.error(piniaMessage);
    } else if (type === "warn") {
      console.warn(piniaMessage);
    } else {
      console.log(piniaMessage);
    }
  }
  function isPinia(o) {
    return "_a" in o && "install" in o;
  }
  function checkClipboardAccess() {
    if (!("clipboard" in navigator)) {
      toastMessage(`Your browser doesn't support the Clipboard API`, "error");
      return true;
    }
  }
  function checkNotFocusedError(error) {
    if (error instanceof Error && error.message.toLowerCase().includes("document is not focused")) {
      toastMessage('You need to activate the "Emulate a focused page" setting in the "Rendering" panel of devtools.', "warn");
      return true;
    }
    return false;
  }
  async function actionGlobalCopyState(pinia2) {
    if (checkClipboardAccess())
      return;
    try {
      await navigator.clipboard.writeText(JSON.stringify(pinia2.state.value));
      toastMessage("Global state copied to clipboard.");
    } catch (error) {
      if (checkNotFocusedError(error))
        return;
      toastMessage(`Failed to serialize the state. Check the console for more details.`, "error");
      console.error(error);
    }
  }
  async function actionGlobalPasteState(pinia2) {
    if (checkClipboardAccess())
      return;
    try {
      loadStoresState(pinia2, JSON.parse(await navigator.clipboard.readText()));
      toastMessage("Global state pasted from clipboard.");
    } catch (error) {
      if (checkNotFocusedError(error))
        return;
      toastMessage(`Failed to deserialize the state from clipboard. Check the console for more details.`, "error");
      console.error(error);
    }
  }
  async function actionGlobalSaveState(pinia2) {
    try {
      saveAs(new Blob([JSON.stringify(pinia2.state.value)], {
        type: "text/plain;charset=utf-8"
      }), "pinia-state.json");
    } catch (error) {
      toastMessage(`Failed to export the state as JSON. Check the console for more details.`, "error");
      console.error(error);
    }
  }
  let fileInput;
  function getFileOpener() {
    if (!fileInput) {
      fileInput = document.createElement("input");
      fileInput.type = "file";
      fileInput.accept = ".json";
    }
    function openFile() {
      return new Promise((resolve, reject) => {
        fileInput.onchange = async () => {
          const files = fileInput.files;
          if (!files)
            return resolve(null);
          const file = files.item(0);
          if (!file)
            return resolve(null);
          return resolve({ text: await file.text(), file });
        };
        fileInput.oncancel = () => resolve(null);
        fileInput.onerror = reject;
        fileInput.click();
      });
    }
    return openFile;
  }
  async function actionGlobalOpenStateFile(pinia2) {
    try {
      const open2 = getFileOpener();
      const result = await open2();
      if (!result)
        return;
      const { text, file } = result;
      loadStoresState(pinia2, JSON.parse(text));
      toastMessage(`Global state imported from "${file.name}".`);
    } catch (error) {
      toastMessage(`Failed to import the state from JSON. Check the console for more details.`, "error");
      console.error(error);
    }
  }
  function loadStoresState(pinia2, state2) {
    for (const key in state2) {
      const storeState = pinia2.state.value[key];
      if (storeState) {
        Object.assign(storeState, state2[key]);
      } else {
        pinia2.state.value[key] = state2[key];
      }
    }
  }
  function formatDisplay(display) {
    return {
      _custom: {
        display
      }
    };
  }
  const PINIA_ROOT_LABEL = "🍍 Pinia (root)";
  const PINIA_ROOT_ID = "_root";
  function formatStoreForInspectorTree(store) {
    return isPinia(store) ? {
      id: PINIA_ROOT_ID,
      label: PINIA_ROOT_LABEL
    } : {
      id: store.$id,
      label: store.$id
    };
  }
  function formatStoreForInspectorState(store) {
    if (isPinia(store)) {
      const storeNames = Array.from(store._s.keys());
      const storeMap = store._s;
      const state22 = {
        state: storeNames.map((storeId) => ({
          editable: true,
          key: storeId,
          value: store.state.value[storeId]
        })),
        getters: storeNames.filter((id) => storeMap.get(id)._getters).map((id) => {
          const store2 = storeMap.get(id);
          return {
            editable: false,
            key: id,
            value: store2._getters.reduce((getters, key) => {
              getters[key] = store2[key];
              return getters;
            }, {})
          };
        })
      };
      return state22;
    }
    const state2 = {
      state: Object.keys(store.$state).map((key) => ({
        editable: true,
        key,
        value: store.$state[key]
      }))
    };
    if (store._getters && store._getters.length) {
      state2.getters = store._getters.map((getterName) => ({
        editable: false,
        key: getterName,
        value: store[getterName]
      }));
    }
    if (store._customProperties.size) {
      state2.customProperties = Array.from(store._customProperties).map((key) => ({
        editable: true,
        key,
        value: store[key]
      }));
    }
    return state2;
  }
  function formatEventData(events) {
    if (!events)
      return {};
    if (Array.isArray(events)) {
      return events.reduce((data, event) => {
        data.keys.push(event.key);
        data.operations.push(event.type);
        data.oldValue[event.key] = event.oldValue;
        data.newValue[event.key] = event.newValue;
        return data;
      }, {
        oldValue: {},
        keys: [],
        operations: [],
        newValue: {}
      });
    } else {
      return {
        operation: formatDisplay(events.type),
        key: formatDisplay(events.key),
        oldValue: events.oldValue,
        newValue: events.newValue
      };
    }
  }
  function formatMutationType(type) {
    switch (type) {
      case MutationType.direct:
        return "mutation";
      case MutationType.patchFunction:
        return "$patch";
      case MutationType.patchObject:
        return "$patch";
      default:
        return "unknown";
    }
  }
  let isTimelineActive = true;
  const componentStateTypes = [];
  const MUTATIONS_LAYER_ID = "pinia:mutations";
  const INSPECTOR_ID = "pinia";
  const { assign: assign$1 } = Object;
  const getStoreType = (id) => "🍍 " + id;
  function registerPiniaDevtools(app, pinia2) {
    setupDevtoolsPlugin({
      id: "dev.esm.pinia",
      label: "Pinia 🍍",
      logo: "https://pinia.vuejs.org/logo.svg",
      packageName: "pinia",
      homepage: "https://pinia.vuejs.org",
      componentStateTypes,
      app
    }, (api) => {
      if (typeof api.now !== "function") {
        toastMessage("You seem to be using an outdated version of Vue Devtools. Are you still using the Beta release instead of the stable one? You can find the links at https://devtools.vuejs.org/guide/installation.html.");
      }
      api.addTimelineLayer({
        id: MUTATIONS_LAYER_ID,
        label: `Pinia 🍍`,
        color: 15064968
      });
      api.addInspector({
        id: INSPECTOR_ID,
        label: "Pinia 🍍",
        icon: "storage",
        treeFilterPlaceholder: "Search stores",
        actions: [
          {
            icon: "content_copy",
            action: () => {
              actionGlobalCopyState(pinia2);
            },
            tooltip: "Serialize and copy the state"
          },
          {
            icon: "content_paste",
            action: async () => {
              await actionGlobalPasteState(pinia2);
              api.sendInspectorTree(INSPECTOR_ID);
              api.sendInspectorState(INSPECTOR_ID);
            },
            tooltip: "Replace the state with the content of your clipboard"
          },
          {
            icon: "save",
            action: () => {
              actionGlobalSaveState(pinia2);
            },
            tooltip: "Save the state as a JSON file"
          },
          {
            icon: "folder_open",
            action: async () => {
              await actionGlobalOpenStateFile(pinia2);
              api.sendInspectorTree(INSPECTOR_ID);
              api.sendInspectorState(INSPECTOR_ID);
            },
            tooltip: "Import the state from a JSON file"
          }
        ],
        nodeActions: [
          {
            icon: "restore",
            tooltip: 'Reset the state (with "$reset")',
            action: (nodeId) => {
              const store = pinia2._s.get(nodeId);
              if (!store) {
                toastMessage(`Cannot reset "${nodeId}" store because it wasn't found.`, "warn");
              } else if (typeof store.$reset !== "function") {
                toastMessage(`Cannot reset "${nodeId}" store because it doesn't have a "$reset" method implemented.`, "warn");
              } else {
                store.$reset();
                toastMessage(`Store "${nodeId}" reset.`);
              }
            }
          }
        ]
      });
      api.on.inspectComponent((payload, ctx) => {
        const proxy = payload.componentInstance && payload.componentInstance.proxy;
        if (proxy && proxy._pStores) {
          const piniaStores = payload.componentInstance.proxy._pStores;
          Object.values(piniaStores).forEach((store) => {
            payload.instanceData.state.push({
              type: getStoreType(store.$id),
              key: "state",
              editable: true,
              value: store._isOptionsAPI ? {
                _custom: {
                  value: vue.toRaw(store.$state),
                  actions: [
                    {
                      icon: "restore",
                      tooltip: "Reset the state of this store",
                      action: () => store.$reset()
                    }
                  ]
                }
              } : (
                // NOTE: workaround to unwrap transferred refs
                Object.keys(store.$state).reduce((state2, key) => {
                  state2[key] = store.$state[key];
                  return state2;
                }, {})
              )
            });
            if (store._getters && store._getters.length) {
              payload.instanceData.state.push({
                type: getStoreType(store.$id),
                key: "getters",
                editable: false,
                value: store._getters.reduce((getters, key) => {
                  try {
                    getters[key] = store[key];
                  } catch (error) {
                    getters[key] = error;
                  }
                  return getters;
                }, {})
              });
            }
          });
        }
      });
      api.on.getInspectorTree((payload) => {
        if (payload.app === app && payload.inspectorId === INSPECTOR_ID) {
          let stores = [pinia2];
          stores = stores.concat(Array.from(pinia2._s.values()));
          payload.rootNodes = (payload.filter ? stores.filter((store) => "$id" in store ? store.$id.toLowerCase().includes(payload.filter.toLowerCase()) : PINIA_ROOT_LABEL.toLowerCase().includes(payload.filter.toLowerCase())) : stores).map(formatStoreForInspectorTree);
        }
      });
      globalThis.$pinia = pinia2;
      api.on.getInspectorState((payload) => {
        if (payload.app === app && payload.inspectorId === INSPECTOR_ID) {
          const inspectedStore = payload.nodeId === PINIA_ROOT_ID ? pinia2 : pinia2._s.get(payload.nodeId);
          if (!inspectedStore) {
            return;
          }
          if (inspectedStore) {
            if (payload.nodeId !== PINIA_ROOT_ID)
              globalThis.$store = vue.toRaw(inspectedStore);
            payload.state = formatStoreForInspectorState(inspectedStore);
          }
        }
      });
      api.on.editInspectorState((payload, ctx) => {
        if (payload.app === app && payload.inspectorId === INSPECTOR_ID) {
          const inspectedStore = payload.nodeId === PINIA_ROOT_ID ? pinia2 : pinia2._s.get(payload.nodeId);
          if (!inspectedStore) {
            return toastMessage(`store "${payload.nodeId}" not found`, "error");
          }
          const { path } = payload;
          if (!isPinia(inspectedStore)) {
            if (path.length !== 1 || !inspectedStore._customProperties.has(path[0]) || path[0] in inspectedStore.$state) {
              path.unshift("$state");
            }
          } else {
            path.unshift("state");
          }
          isTimelineActive = false;
          payload.set(inspectedStore, path, payload.state.value);
          isTimelineActive = true;
        }
      });
      api.on.editComponentState((payload) => {
        if (payload.type.startsWith("🍍")) {
          const storeId = payload.type.replace(/^🍍\s*/, "");
          const store = pinia2._s.get(storeId);
          if (!store) {
            return toastMessage(`store "${storeId}" not found`, "error");
          }
          const { path } = payload;
          if (path[0] !== "state") {
            return toastMessage(`Invalid path for store "${storeId}":
${path}
Only state can be modified.`);
          }
          path[0] = "$state";
          isTimelineActive = false;
          payload.set(store, path, payload.state.value);
          isTimelineActive = true;
        }
      });
    });
  }
  function addStoreToDevtools(app, store) {
    if (!componentStateTypes.includes(getStoreType(store.$id))) {
      componentStateTypes.push(getStoreType(store.$id));
    }
    setupDevtoolsPlugin({
      id: "dev.esm.pinia",
      label: "Pinia 🍍",
      logo: "https://pinia.vuejs.org/logo.svg",
      packageName: "pinia",
      homepage: "https://pinia.vuejs.org",
      componentStateTypes,
      app,
      settings: {
        logStoreChanges: {
          label: "Notify about new/deleted stores",
          type: "boolean",
          defaultValue: true
        }
        // useEmojis: {
        //   label: 'Use emojis in messages ⚡️',
        //   type: 'boolean',
        //   defaultValue: true,
        // },
      }
    }, (api) => {
      const now2 = typeof api.now === "function" ? api.now.bind(api) : Date.now;
      store.$onAction(({ after, onError, name, args }) => {
        const groupId = runningActionId++;
        api.addTimelineEvent({
          layerId: MUTATIONS_LAYER_ID,
          event: {
            time: now2(),
            title: "🛫 " + name,
            subtitle: "start",
            data: {
              store: formatDisplay(store.$id),
              action: formatDisplay(name),
              args
            },
            groupId
          }
        });
        after((result) => {
          activeAction = void 0;
          api.addTimelineEvent({
            layerId: MUTATIONS_LAYER_ID,
            event: {
              time: now2(),
              title: "🛬 " + name,
              subtitle: "end",
              data: {
                store: formatDisplay(store.$id),
                action: formatDisplay(name),
                args,
                result
              },
              groupId
            }
          });
        });
        onError((error) => {
          activeAction = void 0;
          api.addTimelineEvent({
            layerId: MUTATIONS_LAYER_ID,
            event: {
              time: now2(),
              logType: "error",
              title: "💥 " + name,
              subtitle: "end",
              data: {
                store: formatDisplay(store.$id),
                action: formatDisplay(name),
                args,
                error
              },
              groupId
            }
          });
        });
      }, true);
      store._customProperties.forEach((name) => {
        vue.watch(() => vue.unref(store[name]), (newValue, oldValue) => {
          api.notifyComponentUpdate();
          api.sendInspectorState(INSPECTOR_ID);
          if (isTimelineActive) {
            api.addTimelineEvent({
              layerId: MUTATIONS_LAYER_ID,
              event: {
                time: now2(),
                title: "Change",
                subtitle: name,
                data: {
                  newValue,
                  oldValue
                },
                groupId: activeAction
              }
            });
          }
        }, { deep: true });
      });
      store.$subscribe(({ events, type }, state2) => {
        api.notifyComponentUpdate();
        api.sendInspectorState(INSPECTOR_ID);
        if (!isTimelineActive)
          return;
        const eventData = {
          time: now2(),
          title: formatMutationType(type),
          data: assign$1({ store: formatDisplay(store.$id) }, formatEventData(events)),
          groupId: activeAction
        };
        if (type === MutationType.patchFunction) {
          eventData.subtitle = "⤵️";
        } else if (type === MutationType.patchObject) {
          eventData.subtitle = "🧩";
        } else if (events && !Array.isArray(events)) {
          eventData.subtitle = events.type;
        }
        if (events) {
          eventData.data["rawEvent(s)"] = {
            _custom: {
              display: "DebuggerEvent",
              type: "object",
              tooltip: "raw DebuggerEvent[]",
              value: events
            }
          };
        }
        api.addTimelineEvent({
          layerId: MUTATIONS_LAYER_ID,
          event: eventData
        });
      }, { detached: true, flush: "sync" });
      const hotUpdate = store._hotUpdate;
      store._hotUpdate = vue.markRaw((newStore) => {
        hotUpdate(newStore);
        api.addTimelineEvent({
          layerId: MUTATIONS_LAYER_ID,
          event: {
            time: now2(),
            title: "🔥 " + store.$id,
            subtitle: "HMR update",
            data: {
              store: formatDisplay(store.$id),
              info: formatDisplay(`HMR update`)
            }
          }
        });
        api.notifyComponentUpdate();
        api.sendInspectorTree(INSPECTOR_ID);
        api.sendInspectorState(INSPECTOR_ID);
      });
      const { $dispose } = store;
      store.$dispose = () => {
        $dispose();
        api.notifyComponentUpdate();
        api.sendInspectorTree(INSPECTOR_ID);
        api.sendInspectorState(INSPECTOR_ID);
        api.getSettings().logStoreChanges && toastMessage(`Disposed "${store.$id}" store 🗑`);
      };
      api.notifyComponentUpdate();
      api.sendInspectorTree(INSPECTOR_ID);
      api.sendInspectorState(INSPECTOR_ID);
      api.getSettings().logStoreChanges && toastMessage(`"${store.$id}" store installed 🆕`);
    });
  }
  let runningActionId = 0;
  let activeAction;
  function patchActionForGrouping(store, actionNames, wrapWithProxy) {
    const actions = actionNames.reduce((storeActions, actionName) => {
      storeActions[actionName] = vue.toRaw(store)[actionName];
      return storeActions;
    }, {});
    for (const actionName in actions) {
      store[actionName] = function() {
        const _actionId = runningActionId;
        const trackedStore = wrapWithProxy ? new Proxy(store, {
          get(...args) {
            activeAction = _actionId;
            return Reflect.get(...args);
          },
          set(...args) {
            activeAction = _actionId;
            return Reflect.set(...args);
          }
        }) : store;
        activeAction = _actionId;
        const retValue = actions[actionName].apply(trackedStore, arguments);
        activeAction = void 0;
        return retValue;
      };
    }
  }
  function devtoolsPlugin({ app, store, options }) {
    if (store.$id.startsWith("__hot:")) {
      return;
    }
    store._isOptionsAPI = !!options.state;
    if (!store._p._testing) {
      patchActionForGrouping(store, Object.keys(options.actions), store._isOptionsAPI);
      const originalHotUpdate = store._hotUpdate;
      vue.toRaw(store)._hotUpdate = function(newStore) {
        originalHotUpdate.apply(this, arguments);
        patchActionForGrouping(store, Object.keys(newStore._hmrPayload.actions), !!store._isOptionsAPI);
      };
    }
    addStoreToDevtools(
      app,
      // FIXME: is there a way to allow the assignment from Store<Id, S, G, A> to StoreGeneric?
      store
    );
  }
  function createPinia() {
    const scope = vue.effectScope(true);
    const state2 = scope.run(() => vue.ref({}));
    let _p = [];
    let toBeInstalled = [];
    const pinia2 = vue.markRaw({
      install(app) {
        setActivePinia(pinia2);
        {
          pinia2._a = app;
          app.provide(piniaSymbol, pinia2);
          app.config.globalProperties.$pinia = pinia2;
          if (IS_CLIENT) {
            registerPiniaDevtools(app, pinia2);
          }
          toBeInstalled.forEach((plugin) => _p.push(plugin));
          toBeInstalled = [];
        }
      },
      use(plugin) {
        if (!this._a && true) {
          toBeInstalled.push(plugin);
        } else {
          _p.push(plugin);
        }
        return this;
      },
      _p,
      // it's actually undefined here
      // @ts-expect-error
      _a: null,
      _e: scope,
      _s: /* @__PURE__ */ new Map(),
      state: state2
    });
    if (IS_CLIENT && typeof Proxy !== "undefined") {
      pinia2.use(devtoolsPlugin);
    }
    return pinia2;
  }
  function patchObject(newState, oldState) {
    for (const key in oldState) {
      const subPatch = oldState[key];
      if (!(key in newState)) {
        continue;
      }
      const targetValue = newState[key];
      if (isPlainObject(targetValue) && isPlainObject(subPatch) && !vue.isRef(subPatch) && !vue.isReactive(subPatch)) {
        newState[key] = patchObject(targetValue, subPatch);
      } else {
        {
          newState[key] = subPatch;
        }
      }
    }
    return newState;
  }
  const noop = () => {
  };
  function addSubscription(subscriptions, callback, detached, onCleanup = noop) {
    subscriptions.push(callback);
    const removeSubscription = () => {
      const idx = subscriptions.indexOf(callback);
      if (idx > -1) {
        subscriptions.splice(idx, 1);
        onCleanup();
      }
    };
    if (!detached && vue.getCurrentScope()) {
      vue.onScopeDispose(removeSubscription);
    }
    return removeSubscription;
  }
  function triggerSubscriptions(subscriptions, ...args) {
    subscriptions.slice().forEach((callback) => {
      callback(...args);
    });
  }
  const fallbackRunWithContext = (fn) => fn();
  const ACTION_MARKER = Symbol();
  const ACTION_NAME = Symbol();
  function mergeReactiveObjects(target, patchToApply) {
    if (target instanceof Map && patchToApply instanceof Map) {
      patchToApply.forEach((value, key) => target.set(key, value));
    } else if (target instanceof Set && patchToApply instanceof Set) {
      patchToApply.forEach(target.add, target);
    }
    for (const key in patchToApply) {
      if (!patchToApply.hasOwnProperty(key))
        continue;
      const subPatch = patchToApply[key];
      const targetValue = target[key];
      if (isPlainObject(targetValue) && isPlainObject(subPatch) && target.hasOwnProperty(key) && !vue.isRef(subPatch) && !vue.isReactive(subPatch)) {
        target[key] = mergeReactiveObjects(targetValue, subPatch);
      } else {
        target[key] = subPatch;
      }
    }
    return target;
  }
  const skipHydrateSymbol = Symbol("pinia:skipHydration");
  function shouldHydrate(obj) {
    return !isPlainObject(obj) || !obj.hasOwnProperty(skipHydrateSymbol);
  }
  const { assign } = Object;
  function isComputed(o) {
    return !!(vue.isRef(o) && o.effect);
  }
  function createOptionsStore(id, options, pinia2, hot) {
    const { state: state2, actions, getters } = options;
    const initialState = pinia2.state.value[id];
    let store;
    function setup() {
      if (!initialState && !hot) {
        {
          pinia2.state.value[id] = state2 ? state2() : {};
        }
      }
      const localState = hot ? (
        // use ref() to unwrap refs inside state TODO: check if this is still necessary
        vue.toRefs(vue.ref(state2 ? state2() : {}).value)
      ) : vue.toRefs(pinia2.state.value[id]);
      return assign(localState, actions, Object.keys(getters || {}).reduce((computedGetters, name) => {
        if (name in localState) {
          console.warn(`[🍍]: A getter cannot have the same name as another state property. Rename one of them. Found with "${name}" in store "${id}".`);
        }
        computedGetters[name] = vue.markRaw(vue.computed(() => {
          setActivePinia(pinia2);
          const store2 = pinia2._s.get(id);
          return getters[name].call(store2, store2);
        }));
        return computedGetters;
      }, {}));
    }
    store = createSetupStore(id, setup, options, pinia2, hot, true);
    return store;
  }
  function createSetupStore($id, setup, options = {}, pinia2, hot, isOptionsStore) {
    let scope;
    const optionsForPlugin = assign({ actions: {} }, options);
    if (!pinia2._e.active) {
      throw new Error("Pinia destroyed");
    }
    const $subscribeOptions = { deep: true };
    {
      $subscribeOptions.onTrigger = (event) => {
        if (isListening) {
          debuggerEvents = event;
        } else if (isListening == false && !store._hotUpdating) {
          if (Array.isArray(debuggerEvents)) {
            debuggerEvents.push(event);
          } else {
            console.error("🍍 debuggerEvents should be an array. This is most likely an internal Pinia bug.");
          }
        }
      };
    }
    let isListening;
    let isSyncListening;
    let subscriptions = [];
    let actionSubscriptions = [];
    let debuggerEvents;
    const initialState = pinia2.state.value[$id];
    if (!isOptionsStore && !initialState && !hot) {
      {
        pinia2.state.value[$id] = {};
      }
    }
    const hotState = vue.ref({});
    let activeListener;
    function $patch(partialStateOrMutator) {
      let subscriptionMutation;
      isListening = isSyncListening = false;
      {
        debuggerEvents = [];
      }
      if (typeof partialStateOrMutator === "function") {
        partialStateOrMutator(pinia2.state.value[$id]);
        subscriptionMutation = {
          type: MutationType.patchFunction,
          storeId: $id,
          events: debuggerEvents
        };
      } else {
        mergeReactiveObjects(pinia2.state.value[$id], partialStateOrMutator);
        subscriptionMutation = {
          type: MutationType.patchObject,
          payload: partialStateOrMutator,
          storeId: $id,
          events: debuggerEvents
        };
      }
      const myListenerId = activeListener = Symbol();
      vue.nextTick().then(() => {
        if (activeListener === myListenerId) {
          isListening = true;
        }
      });
      isSyncListening = true;
      triggerSubscriptions(subscriptions, subscriptionMutation, pinia2.state.value[$id]);
    }
    const $reset = isOptionsStore ? function $reset2() {
      const { state: state2 } = options;
      const newState = state2 ? state2() : {};
      this.$patch(($state) => {
        assign($state, newState);
      });
    } : (
      /* istanbul ignore next */
      () => {
        throw new Error(`🍍: Store "${$id}" is built using the setup syntax and does not implement $reset().`);
      }
    );
    function $dispose() {
      scope.stop();
      subscriptions = [];
      actionSubscriptions = [];
      pinia2._s.delete($id);
    }
    const action = (fn, name = "") => {
      if (ACTION_MARKER in fn) {
        fn[ACTION_NAME] = name;
        return fn;
      }
      const wrappedAction = function() {
        setActivePinia(pinia2);
        const args = Array.from(arguments);
        const afterCallbackList = [];
        const onErrorCallbackList = [];
        function after(callback) {
          afterCallbackList.push(callback);
        }
        function onError(callback) {
          onErrorCallbackList.push(callback);
        }
        triggerSubscriptions(actionSubscriptions, {
          args,
          name: wrappedAction[ACTION_NAME],
          store,
          after,
          onError
        });
        let ret;
        try {
          ret = fn.apply(this && this.$id === $id ? this : store, args);
        } catch (error) {
          triggerSubscriptions(onErrorCallbackList, error);
          throw error;
        }
        if (ret instanceof Promise) {
          return ret.then((value) => {
            triggerSubscriptions(afterCallbackList, value);
            return value;
          }).catch((error) => {
            triggerSubscriptions(onErrorCallbackList, error);
            return Promise.reject(error);
          });
        }
        triggerSubscriptions(afterCallbackList, ret);
        return ret;
      };
      wrappedAction[ACTION_MARKER] = true;
      wrappedAction[ACTION_NAME] = name;
      return wrappedAction;
    };
    const _hmrPayload = /* @__PURE__ */ vue.markRaw({
      actions: {},
      getters: {},
      state: [],
      hotState
    });
    const partialStore = {
      _p: pinia2,
      // _s: scope,
      $id,
      $onAction: addSubscription.bind(null, actionSubscriptions),
      $patch,
      $reset,
      $subscribe(callback, options2 = {}) {
        const removeSubscription = addSubscription(subscriptions, callback, options2.detached, () => stopWatcher());
        const stopWatcher = scope.run(() => vue.watch(() => pinia2.state.value[$id], (state2) => {
          if (options2.flush === "sync" ? isSyncListening : isListening) {
            callback({
              storeId: $id,
              type: MutationType.direct,
              events: debuggerEvents
            }, state2);
          }
        }, assign({}, $subscribeOptions, options2)));
        return removeSubscription;
      },
      $dispose
    };
    const store = vue.reactive(assign(
      {
        _hmrPayload,
        _customProperties: vue.markRaw(/* @__PURE__ */ new Set())
        // devtools custom properties
      },
      partialStore
      // must be added later
      // setupStore
    ));
    pinia2._s.set($id, store);
    const runWithContext = pinia2._a && pinia2._a.runWithContext || fallbackRunWithContext;
    const setupStore2 = runWithContext(() => pinia2._e.run(() => (scope = vue.effectScope()).run(() => setup({ action }))));
    for (const key in setupStore2) {
      const prop = setupStore2[key];
      if (vue.isRef(prop) && !isComputed(prop) || vue.isReactive(prop)) {
        if (hot) {
          set$1(hotState.value, key, vue.toRef(setupStore2, key));
        } else if (!isOptionsStore) {
          if (initialState && shouldHydrate(prop)) {
            if (vue.isRef(prop)) {
              prop.value = initialState[key];
            } else {
              mergeReactiveObjects(prop, initialState[key]);
            }
          }
          {
            pinia2.state.value[$id][key] = prop;
          }
        }
        {
          _hmrPayload.state.push(key);
        }
      } else if (typeof prop === "function") {
        const actionValue = hot ? prop : action(prop, key);
        {
          setupStore2[key] = actionValue;
        }
        {
          _hmrPayload.actions[key] = prop;
        }
        optionsForPlugin.actions[key] = prop;
      } else {
        if (isComputed(prop)) {
          _hmrPayload.getters[key] = isOptionsStore ? (
            // @ts-expect-error
            options.getters[key]
          ) : prop;
          if (IS_CLIENT) {
            const getters = setupStore2._getters || // @ts-expect-error: same
            (setupStore2._getters = vue.markRaw([]));
            getters.push(key);
          }
        }
      }
    }
    {
      assign(store, setupStore2);
      assign(vue.toRaw(store), setupStore2);
    }
    Object.defineProperty(store, "$state", {
      get: () => hot ? hotState.value : pinia2.state.value[$id],
      set: (state2) => {
        if (hot) {
          throw new Error("cannot set hotState");
        }
        $patch(($state) => {
          assign($state, state2);
        });
      }
    });
    {
      store._hotUpdate = vue.markRaw((newStore) => {
        store._hotUpdating = true;
        newStore._hmrPayload.state.forEach((stateKey) => {
          if (stateKey in store.$state) {
            const newStateTarget = newStore.$state[stateKey];
            const oldStateSource = store.$state[stateKey];
            if (typeof newStateTarget === "object" && isPlainObject(newStateTarget) && isPlainObject(oldStateSource)) {
              patchObject(newStateTarget, oldStateSource);
            } else {
              newStore.$state[stateKey] = oldStateSource;
            }
          }
          set$1(store, stateKey, vue.toRef(newStore.$state, stateKey));
        });
        Object.keys(store.$state).forEach((stateKey) => {
          if (!(stateKey in newStore.$state)) {
            del(store, stateKey);
          }
        });
        isListening = false;
        isSyncListening = false;
        pinia2.state.value[$id] = vue.toRef(newStore._hmrPayload, "hotState");
        isSyncListening = true;
        vue.nextTick().then(() => {
          isListening = true;
        });
        for (const actionName in newStore._hmrPayload.actions) {
          const actionFn = newStore[actionName];
          set$1(store, actionName, action(actionFn, actionName));
        }
        for (const getterName in newStore._hmrPayload.getters) {
          const getter = newStore._hmrPayload.getters[getterName];
          const getterValue = isOptionsStore ? (
            // special handling of options api
            vue.computed(() => {
              setActivePinia(pinia2);
              return getter.call(store, store);
            })
          ) : getter;
          set$1(store, getterName, getterValue);
        }
        Object.keys(store._hmrPayload.getters).forEach((key) => {
          if (!(key in newStore._hmrPayload.getters)) {
            del(store, key);
          }
        });
        Object.keys(store._hmrPayload.actions).forEach((key) => {
          if (!(key in newStore._hmrPayload.actions)) {
            del(store, key);
          }
        });
        store._hmrPayload = newStore._hmrPayload;
        store._getters = newStore._getters;
        store._hotUpdating = false;
      });
    }
    if (IS_CLIENT) {
      const nonEnumerable = {
        writable: true,
        configurable: true,
        // avoid warning on devtools trying to display this property
        enumerable: false
      };
      ["_p", "_hmrPayload", "_getters", "_customProperties"].forEach((p) => {
        Object.defineProperty(store, p, assign({ value: store[p] }, nonEnumerable));
      });
    }
    pinia2._p.forEach((extender) => {
      if (IS_CLIENT) {
        const extensions = scope.run(() => extender({
          store,
          app: pinia2._a,
          pinia: pinia2,
          options: optionsForPlugin
        }));
        Object.keys(extensions || {}).forEach((key) => store._customProperties.add(key));
        assign(store, extensions);
      } else {
        assign(store, scope.run(() => extender({
          store,
          app: pinia2._a,
          pinia: pinia2,
          options: optionsForPlugin
        })));
      }
    });
    if (store.$state && typeof store.$state === "object" && typeof store.$state.constructor === "function" && !store.$state.constructor.toString().includes("[native code]")) {
      console.warn(`[🍍]: The "state" must be a plain object. It cannot be
	state: () => new MyClass()
Found in store "${store.$id}".`);
    }
    if (initialState && isOptionsStore && options.hydrate) {
      options.hydrate(store.$state, initialState);
    }
    isListening = true;
    isSyncListening = true;
    return store;
  }
  /*! #__NO_SIDE_EFFECTS__ */
  // @__NO_SIDE_EFFECTS__
  function defineStore(idOrOptions, setup, setupOptions) {
    let id;
    let options;
    const isSetupStore = typeof setup === "function";
    if (typeof idOrOptions === "string") {
      id = idOrOptions;
      options = isSetupStore ? setupOptions : setup;
    } else {
      options = idOrOptions;
      id = idOrOptions.id;
      if (typeof id !== "string") {
        throw new Error(`[🍍]: "defineStore()" must be passed a store id as its first argument.`);
      }
    }
    function useStore(pinia2, hot) {
      const hasContext = vue.hasInjectionContext();
      pinia2 = // in test mode, ignore the argument provided as we can always retrieve a
      // pinia instance with getActivePinia()
      pinia2 || (hasContext ? vue.inject(piniaSymbol, null) : null);
      if (pinia2)
        setActivePinia(pinia2);
      if (!activePinia) {
        throw new Error(`[🍍]: "getActivePinia()" was called but there was no active Pinia. Are you trying to use a store before calling "app.use(pinia)"?
See https://pinia.vuejs.org/core-concepts/outside-component-usage.html for help.
This will fail in production.`);
      }
      pinia2 = activePinia;
      if (!pinia2._s.has(id)) {
        if (isSetupStore) {
          createSetupStore(id, setup, options, pinia2);
        } else {
          createOptionsStore(id, options, pinia2);
        }
        {
          useStore._pinia = pinia2;
        }
      }
      const store = pinia2._s.get(id);
      if (hot) {
        const hotId = "__hot:" + id;
        const newStore = isSetupStore ? createSetupStore(hotId, setup, options, pinia2, true) : createOptionsStore(hotId, assign({}, options), pinia2, true);
        hot._hotUpdate(newStore);
        delete pinia2.state.value[hotId];
        pinia2._s.delete(hotId);
      }
      if (IS_CLIENT) {
        const currentInstance = vue.getCurrentInstance();
        if (currentInstance && currentInstance.proxy && // avoid adding stores that are just built for hot module replacement
        !hot) {
          const vm = currentInstance.proxy;
          const cache2 = "_pStores" in vm ? vm._pStores : vm._pStores = {};
          cache2[id] = store;
        }
      }
      return store;
    }
    useStore.$id = id;
    return useStore;
  }
  const useCartStore = /* @__PURE__ */ defineStore("cart", () => {
    const items = vue.ref([]);
    const buyNowItem = vue.ref(null);
    const selectedItems = vue.computed(() => items.value.filter((i) => i.selected));
    const totalCount = vue.computed(() => items.value.reduce((sum, i) => sum + i.quantity, 0));
    const selectedCount = vue.computed(() => selectedItems.value.reduce((sum, i) => sum + i.quantity, 0));
    const totalPrice = vue.computed(() => selectedItems.value.reduce((sum, i) => sum + i.price * i.quantity, 0));
    const isAllSelected = vue.computed(() => items.value.length > 0 && items.value.every((i) => i.selected));
    function setItems(data) {
      items.value = data.map((item) => ({ ...item, selected: true }));
      saveToStorage();
    }
    function addToCart2(item) {
      const existing = items.value.find((i) => i.skuId === item.skuId);
      if (existing) {
        existing.quantity += item.quantity;
      } else {
        items.value.push({ ...item, selected: true });
      }
      saveToStorage();
    }
    function removeFromCart2(itemId) {
      items.value = items.value.filter((i) => i.id !== itemId);
      saveToStorage();
    }
    function updateQuantity(itemId, quantity) {
      const item = items.value.find((i) => i.id === itemId);
      if (item) {
        item.quantity = quantity;
        saveToStorage();
      }
    }
    function toggleSelect(itemId) {
      const item = items.value.find((i) => i.id === itemId);
      if (item) {
        item.selected = !item.selected;
        saveToStorage();
      }
    }
    function toggleSelectAll() {
      const newState = !isAllSelected.value;
      items.value.forEach((i) => i.selected = newState);
      saveToStorage();
    }
    function clearSelected() {
      items.value = items.value.filter((item) => !item.selected);
      saveToStorage();
    }
    function clearCart() {
      items.value = [];
      saveToStorage();
    }
    function setBuyNow(item) {
      buyNowItem.value = { ...item };
    }
    function clearBuyNow() {
      buyNowItem.value = null;
    }
    function saveToStorage() {
      uni.setStorageSync("cartItems", JSON.stringify(items.value));
    }
    function initFromStorage() {
      const stored = uni.getStorageSync("cartItems");
      if (stored) {
        try {
          items.value = JSON.parse(stored);
        } catch (e) {
          items.value = [];
        }
      }
    }
    return {
      items,
      buyNowItem,
      selectedItems,
      totalCount,
      selectedCount,
      totalPrice,
      isAllSelected,
      setItems,
      addToCart: addToCart2,
      removeFromCart: removeFromCart2,
      updateQuantity,
      toggleSelect,
      toggleSelectAll,
      clearSelected,
      clearCart,
      setBuyNow,
      clearBuyNow,
      initFromStorage
    };
  });
  function getCartList() {
    return http.get("/cart/list");
  }
  function addToCart(data) {
    return http.post("/cart/add", data);
  }
  function removeFromCart(ids) {
    return http.post("/cart/delete", { ids });
  }
  function updateCartItem(data) {
    return http.post("/cart/update", data);
  }
  function useCart() {
    const cartStore = useCartStore();
    async function fetchCart() {
      try {
        const items = await getCartList();
        cartStore.setItems(items);
      } catch (e) {
        formatAppLog("error", "at composables/useCart.ts:13", "获取购物车失败", e);
      }
    }
    function addCart(product) {
      cartStore.addToCart(product);
      addToCart({
        productId: product.productId,
        skuId: product.skuId,
        productName: product.productName,
        spec: product.spec,
        price: product.price,
        quantity: product.quantity,
        image: product.image
      }).catch(() => {
      });
      uni.showToast({ title: "已加入购物车", icon: "success" });
    }
    function removeItem(itemId) {
      uni.showModal({
        title: "提示",
        content: "确定删除该商品吗？",
        success: (res) => {
          if (res.confirm) {
            cartStore.removeFromCart(itemId);
            removeFromCart([itemId]).catch(() => {
            });
          }
        }
      });
    }
    function updateQty(itemId, qty) {
      if (qty < 1)
        return;
      cartStore.updateQuantity(itemId, qty);
      updateCartItem({ id: itemId, quantity: qty }).catch(() => {
      });
    }
    function toggleSelect(itemId) {
      cartStore.toggleSelect(itemId);
    }
    function toggleSelectAll() {
      cartStore.toggleSelectAll();
    }
    function clearCart() {
      cartStore.clearCart();
    }
    return {
      cartStore,
      fetchCart,
      addCart,
      removeItem,
      updateQty,
      toggleSelect,
      toggleSelectAll,
      clearCart
    };
  }
  const _sfc_main$u = /* @__PURE__ */ vue.defineComponent({
    __name: "cart",
    setup(__props, { expose: __expose }) {
      __expose();
      const { cartStore, fetchCart, removeItem } = useCart();
      const isEditing = vue.ref(false);
      vue.onMounted(() => {
        fetchCart();
      });
      onPullDownRefresh(async () => {
        try {
          await Promise.resolve(fetchCart());
        } catch (e) {
          formatAppLog("error", "at pages/cart/cart.vue:82", "刷新失败", e);
        } finally {
          uni.stopPullDownRefresh();
        }
      });
      function toggleEdit() {
        isEditing.value = !isEditing.value;
      }
      function handleBatchDelete() {
        const selected = cartStore.selectedItems;
        if (selected.length === 0) {
          uni.showToast({ title: "请选择要删除的商品", icon: "none" });
          return;
        }
        uni.showModal({
          title: "提示",
          content: `确定删除选中的 ${selected.length} 件商品吗？`,
          success: (res) => {
            if (res.confirm) {
              selected.forEach((item) => removeItem(item.id));
              isEditing.value = false;
            }
          }
        });
      }
      function handleDelete(itemId) {
        removeItem(itemId);
      }
      function handleCheckout() {
        if (cartStore.selectedCount === 0) {
          uni.showToast({ title: "请选择商品", icon: "none" });
          return;
        }
        uni.navigateTo({ url: "/pagesB/order/confirm" });
      }
      function goHome() {
        uni.switchTab({ url: "/pages/home/home" });
      }
      const __returned__ = { cartStore, fetchCart, removeItem, isEditing, toggleEdit, handleBatchDelete, handleDelete, handleCheckout, goHome, MyEmpty, MyPrice, CartItem };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$t(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "cart-page" }, [
      vue.createElementVNode("view", { class: "header" }, [
        vue.createElementVNode("text", { class: "title" }, "购物车"),
        vue.createElementVNode(
          "text",
          {
            class: "edit-btn",
            onClick: $setup.toggleEdit
          },
          vue.toDisplayString($setup.isEditing ? "完成" : "编辑"),
          1
          /* TEXT */
        )
      ]),
      vue.createElementVNode("scroll-view", {
        "scroll-y": "",
        class: "cart-scroll"
      }, [
        $setup.cartStore.items.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "empty"
        }, [
          vue.createVNode($setup["MyEmpty"], {
            text: "购物车是空的",
            "show-action": true,
            "action-text": "去逛逛",
            onAction: $setup.goHome
          })
        ])) : (vue.openBlock(), vue.createElementBlock("view", { key: 1 }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($setup.cartStore.items, (item) => {
              return vue.openBlock(), vue.createBlock($setup["CartItem"], {
                key: item.id,
                item,
                editing: $setup.isEditing,
                onToggleSelect: ($event) => $setup.cartStore.toggleSelect(item.id),
                onIncrease: ($event) => $setup.cartStore.updateQuantity(item.id, item.quantity + 1),
                onDecrease: ($event) => $setup.cartStore.updateQuantity(item.id, item.quantity - 1),
                onDelete: ($event) => $setup.handleDelete(item.id)
              }, null, 8, ["item", "editing", "onToggleSelect", "onIncrease", "onDecrease", "onDelete"]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ]))
      ]),
      $setup.cartStore.items.length > 0 && !$setup.isEditing ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "bottom-bar"
      }, [
        vue.createElementVNode("view", {
          class: "select-all",
          onClick: _cache[0] || (_cache[0] = ($event) => $setup.cartStore.toggleSelectAll())
        }, [
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass(["checkbox", { checked: $setup.cartStore.isAllSelected }])
            },
            [
              $setup.cartStore.isAllSelected ? (vue.openBlock(), vue.createElementBlock("text", {
                key: 0,
                class: "check-icon"
              }, "✓")) : vue.createCommentVNode("v-if", true)
            ],
            2
            /* CLASS */
          ),
          vue.createElementVNode("text", { class: "select-text" }, "全选")
        ]),
        vue.createElementVNode("view", { class: "total-section" }, [
          vue.createElementVNode("text", { class: "total-label" }, "合计："),
          vue.createVNode($setup["MyPrice"], {
            price: $setup.cartStore.totalPrice
          }, null, 8, ["price"])
        ]),
        vue.createElementVNode(
          "view",
          {
            class: vue.normalizeClass(["checkout-btn", { disabled: $setup.cartStore.selectedCount === 0 }]),
            onClick: $setup.handleCheckout
          },
          [
            vue.createElementVNode(
              "text",
              null,
              "结算(" + vue.toDisplayString($setup.cartStore.selectedCount) + ")",
              1
              /* TEXT */
            )
          ],
          2
          /* CLASS */
        )
      ])) : vue.createCommentVNode("v-if", true),
      $setup.cartStore.items.length > 0 && $setup.isEditing ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 1,
        class: "bottom-bar"
      }, [
        vue.createElementVNode("view", {
          class: "select-all",
          onClick: _cache[1] || (_cache[1] = ($event) => $setup.cartStore.toggleSelectAll())
        }, [
          vue.createElementVNode(
            "view",
            {
              class: vue.normalizeClass(["checkbox", { checked: $setup.cartStore.isAllSelected }])
            },
            [
              $setup.cartStore.isAllSelected ? (vue.openBlock(), vue.createElementBlock("text", {
                key: 0,
                class: "check-icon"
              }, "✓")) : vue.createCommentVNode("v-if", true)
            ],
            2
            /* CLASS */
          ),
          vue.createElementVNode("text", { class: "select-text" }, "全选")
        ]),
        vue.createElementVNode("view", {
          class: "delete-btn-edit",
          onClick: $setup.handleBatchDelete
        }, [
          vue.createElementVNode("text", null, "删除")
        ])
      ])) : vue.createCommentVNode("v-if", true)
    ]);
  }
  const PagesCartCart = /* @__PURE__ */ _export_sfc(_sfc_main$u, [["render", _sfc_render$t], ["__scopeId", "data-v-fb6ea9e5"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/pages/cart/cart.vue"]]);
  function login(data) {
    return http.post("/user/login", data);
  }
  function getProfile() {
    return http.get("/user/profile");
  }
  function register(data) {
    return http.post("/user/register", data);
  }
  function updateProfile(data) {
    return http.post("/user/profile", data);
  }
  const useUserStore = /* @__PURE__ */ defineStore("user", () => {
    const token = vue.ref(uni.getStorageSync("token") || "");
    const userInfo = vue.ref(null);
    const isLoggedIn = vue.computed(() => !!token.value);
    const isAdmin = vue.computed(() => {
      var _a2;
      return ((_a2 = userInfo.value) == null ? void 0 : _a2.role) === "admin";
    });
    const isSeller = vue.computed(() => {
      var _a2;
      return ((_a2 = userInfo.value) == null ? void 0 : _a2.role) === "seller";
    });
    const userId = vue.computed(() => {
      var _a2;
      return (_a2 = userInfo.value) == null ? void 0 : _a2.id;
    });
    const nickname = vue.computed(() => {
      var _a2, _b2;
      return ((_a2 = userInfo.value) == null ? void 0 : _a2.nickname) || ((_b2 = userInfo.value) == null ? void 0 : _b2.username) || "未登录";
    });
    const avatar = vue.computed(() => {
      var _a2;
      return ((_a2 = userInfo.value) == null ? void 0 : _a2.avatar) || "/static/images/avatar-default.png";
    });
    const balance = vue.computed(() => {
      var _a2;
      return ((_a2 = userInfo.value) == null ? void 0 : _a2.balance) ?? 0;
    });
    async function login$1(username, password, role) {
      const res = await login({ username, password, role });
      token.value = res.token;
      userInfo.value = res.user;
      uni.setStorageSync("token", res.token);
      if (res.user.role === "seller") {
        uni.setStorageSync("sellerToken", res.token);
        uni.setStorageSync("sellerInfo", JSON.stringify(res.user));
      } else if (res.user.role === "admin") {
        uni.setStorageSync("adminToken", res.token);
        uni.setStorageSync("adminInfo", JSON.stringify(res.user));
      }
      uni.setStorageSync("userInfo", JSON.stringify(res.user));
      return res.user;
    }
    async function fetchUserInfo() {
      if (!token.value)
        return;
      try {
        const res = await getProfile();
        userInfo.value = res;
        uni.setStorageSync("userInfo", JSON.stringify(res));
      } catch (e) {
        formatAppLog("error", "at stores/user.ts:48", "获取用户信息失败", e);
      }
    }
    function initFromStorage() {
      const storedToken = uni.getStorageSync("token");
      const storedUser = uni.getStorageSync("userInfo");
      if (storedToken) {
        token.value = storedToken;
      }
      if (storedUser) {
        try {
          userInfo.value = JSON.parse(storedUser);
        } catch (e) {
          userInfo.value = null;
        }
      }
    }
    function logout() {
      token.value = "";
      userInfo.value = null;
      uni.removeStorageSync("token");
      uni.removeStorageSync("userInfo");
      uni.removeStorageSync("sellerToken");
      uni.removeStorageSync("sellerInfo");
      uni.removeStorageSync("adminToken");
      uni.removeStorageSync("adminInfo");
      uni.reLaunch({ url: "/pages/login/login" });
    }
    function syncRoleAuth() {
      var _a2, _b2;
      if (((_a2 = userInfo.value) == null ? void 0 : _a2.role) === "seller") {
        uni.setStorageSync("sellerToken", token.value);
      } else if (((_b2 = userInfo.value) == null ? void 0 : _b2.role) === "admin") {
        uni.setStorageSync("adminToken", token.value);
      }
    }
    async function updateProfile$1(data) {
      const res = await updateProfile(data);
      userInfo.value = res;
      uni.setStorageSync("userInfo", JSON.stringify(res));
      return res;
    }
    return {
      token,
      userInfo,
      isLoggedIn,
      isAdmin,
      isSeller,
      userId,
      nickname,
      avatar,
      balance,
      login: login$1,
      fetchUserInfo,
      initFromStorage,
      logout,
      syncRoleAuth,
      updateProfile: updateProfile$1
    };
  });
  const _sfc_main$t = /* @__PURE__ */ vue.defineComponent({
    __name: "user",
    setup(__props, { expose: __expose }) {
      __expose();
      const userStore = useUserStore();
      function goLogin() {
        uni.navigateTo({ url: "/pages/login/login" });
      }
      function goOrderList(status) {
        if (!userStore.isLoggedIn) {
          goLogin();
          return;
        }
        uni.navigateTo({ url: `/pagesB/order/list?status=${status}` });
      }
      function goPage(url) {
        if (!userStore.isLoggedIn) {
          goLogin();
          return;
        }
        uni.navigateTo({ url });
      }
      function handleLogout() {
        uni.showModal({
          title: "提示",
          content: "确定退出登录吗？",
          success: (res) => {
            if (res.confirm) {
              userStore.logout();
            }
          }
        });
      }
      function handleRecharge() {
        uni.showToast({ title: "充值途径暂未开放", icon: "none" });
      }
      function handleWithdraw() {
        uni.showToast({ title: "余额提现功能开发中", icon: "none" });
      }
      const __returned__ = { userStore, goLogin, goOrderList, goPage, handleLogout, handleRecharge, handleWithdraw };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$s(_ctx, _cache, $props, $setup, $data, $options) {
    var _a2;
    return vue.openBlock(), vue.createElementBlock("view", { class: "user-page" }, [
      vue.createElementVNode("view", { class: "user-header" }, [
        $setup.userStore.isLoggedIn ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "user-info"
        }, [
          vue.createElementVNode("image", {
            class: "avatar",
            src: $setup.userStore.avatar,
            mode: "aspectFill"
          }, null, 8, ["src"]),
          vue.createElementVNode("view", { class: "info" }, [
            vue.createElementVNode(
              "text",
              { class: "nickname" },
              vue.toDisplayString($setup.userStore.nickname),
              1
              /* TEXT */
            ),
            vue.createElementVNode(
              "text",
              { class: "phone" },
              vue.toDisplayString(((_a2 = $setup.userStore.userInfo) == null ? void 0 : _a2.phone) || ""),
              1
              /* TEXT */
            )
          ])
        ])) : (vue.openBlock(), vue.createElementBlock("view", {
          key: 1,
          class: "user-info",
          onClick: $setup.goLogin
        }, [
          vue.createElementVNode("view", { class: "avatar-placeholder" }, [
            vue.createElementVNode("text", null, "👤")
          ]),
          vue.createElementVNode("view", { class: "info" }, [
            vue.createElementVNode("text", { class: "login-tip" }, "点击登录")
          ])
        ]))
      ]),
      vue.createElementVNode("view", { class: "order-section" }, [
        vue.createElementVNode("view", { class: "section-header" }, [
          vue.createElementVNode("text", { class: "section-title" }, "我的订单"),
          vue.createElementVNode("text", {
            class: "section-more",
            onClick: _cache[0] || (_cache[0] = ($event) => $setup.goOrderList("all"))
          }, "全部订单 >")
        ]),
        vue.createElementVNode("view", { class: "order-icons" }, [
          vue.createElementVNode("view", {
            class: "order-icon",
            onClick: _cache[1] || (_cache[1] = ($event) => $setup.goOrderList("pending_payment"))
          }, [
            vue.createElementVNode("text", { class: "icon" }, "💰"),
            vue.createElementVNode("text", { class: "icon-text" }, "待付款")
          ]),
          vue.createElementVNode("view", {
            class: "order-icon",
            onClick: _cache[2] || (_cache[2] = ($event) => $setup.goOrderList("pending_ship"))
          }, [
            vue.createElementVNode("text", { class: "icon" }, "📦"),
            vue.createElementVNode("text", { class: "icon-text" }, "待发货")
          ]),
          vue.createElementVNode("view", {
            class: "order-icon",
            onClick: _cache[3] || (_cache[3] = ($event) => $setup.goOrderList("pending_receipt"))
          }, [
            vue.createElementVNode("text", { class: "icon" }, "🚚"),
            vue.createElementVNode("text", { class: "icon-text" }, "待收货")
          ]),
          vue.createElementVNode("view", {
            class: "order-icon",
            onClick: _cache[4] || (_cache[4] = ($event) => $setup.goOrderList("completed"))
          }, [
            vue.createElementVNode("text", { class: "icon" }, "✅"),
            vue.createElementVNode("text", { class: "icon-text" }, "已完成")
          ])
        ])
      ]),
      $setup.userStore.isLoggedIn ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "balance-section"
      }, [
        vue.createElementVNode("view", { class: "balance-left" }, [
          vue.createElementVNode("text", { class: "balance-label" }, "账户余额"),
          vue.createElementVNode(
            "text",
            { class: "balance-amount" },
            "¥" + vue.toDisplayString($setup.userStore.balance.toFixed(2)),
            1
            /* TEXT */
          )
        ]),
        vue.createElementVNode("view", { class: "balance-right" }, [
          vue.createElementVNode("view", {
            class: "balance-btn recharge-btn",
            onClick: $setup.handleRecharge
          }, [
            vue.createElementVNode("text", { class: "balance-btn-text" }, "充值")
          ]),
          vue.createElementVNode("view", {
            class: "balance-btn withdraw-btn",
            onClick: $setup.handleWithdraw
          }, [
            vue.createElementVNode("text", { class: "balance-btn-text" }, "提现")
          ])
        ])
      ])) : vue.createCommentVNode("v-if", true),
      vue.createElementVNode("view", { class: "menu-section" }, [
        vue.createElementVNode("view", {
          class: "menu-item",
          onClick: _cache[5] || (_cache[5] = ($event) => $setup.goPage("/pagesC/user/profile"))
        }, [
          vue.createElementVNode("text", { class: "menu-icon" }, "👤"),
          vue.createElementVNode("text", { class: "menu-text" }, "个人信息"),
          vue.createElementVNode("text", { class: "menu-arrow" }, ">")
        ]),
        vue.createElementVNode("view", {
          class: "menu-item",
          onClick: _cache[6] || (_cache[6] = ($event) => $setup.goPage("/pagesC/user/address/list"))
        }, [
          vue.createElementVNode("text", { class: "menu-icon" }, "📍"),
          vue.createElementVNode("text", { class: "menu-text" }, "收货地址"),
          vue.createElementVNode("text", { class: "menu-arrow" }, ">")
        ]),
        vue.createElementVNode("view", {
          class: "menu-item",
          onClick: _cache[7] || (_cache[7] = ($event) => $setup.goPage("/pagesC/user/coupon/list"))
        }, [
          vue.createElementVNode("text", { class: "menu-icon" }, "🎫"),
          vue.createElementVNode("text", { class: "menu-text" }, "优惠券"),
          vue.createElementVNode("text", { class: "menu-arrow" }, ">")
        ])
      ]),
      $setup.userStore.isLoggedIn ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 1,
        class: "logout-btn",
        onClick: $setup.handleLogout
      }, [
        vue.createElementVNode("text", null, "退出登录")
      ])) : vue.createCommentVNode("v-if", true)
    ]);
  }
  const PagesUserUser = /* @__PURE__ */ _export_sfc(_sfc_main$t, [["render", _sfc_render$s], ["__scopeId", "data-v-99b0ba47"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/pages/user/user.vue"]]);
  const _sfc_main$s = /* @__PURE__ */ vue.defineComponent({
    __name: "login",
    setup(__props, { expose: __expose }) {
      __expose();
      const userStore = useUserStore();
      const formData = vue.ref({
        username: "",
        password: ""
      });
      const loading = vue.ref(false);
      const selectedRole = vue.ref("user");
      const isFormValid = vue.computed(() => {
        return formData.value.username.trim() && formData.value.password.trim();
      });
      async function handleLogin() {
        if (!isFormValid.value || loading.value)
          return;
        loading.value = true;
        try {
          const user = await userStore.login(
            formData.value.username,
            formData.value.password,
            selectedRole.value
          );
          uni.showToast({ title: "登录成功", icon: "success" });
          setTimeout(() => {
            if (user.role === "seller") {
              uni.reLaunch({ url: "/pagesD/seller/index" });
            } else if (user.role === "admin") {
              uni.reLaunch({ url: "/pagesE/admin/index" });
            } else {
              uni.switchTab({ url: "/pages/home/home" });
            }
          }, 1e3);
        } catch (e) {
          formatAppLog("error", "at pages/login/login.vue:97", "登录失败", e);
        } finally {
          loading.value = false;
        }
      }
      function goRegister() {
        uni.navigateTo({ url: "/pages/register/register" });
      }
      const __returned__ = { userStore, formData, loading, selectedRole, isFormValid, handleLogin, goRegister };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$r(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "login-page" }, [
      vue.createElementVNode("view", { class: "logo-section" }, [
        vue.createElementVNode("view", { class: "logo" }, [
          vue.createElementVNode("text", { class: "logo-text" }, "🛒")
        ]),
        vue.createElementVNode("text", { class: "app-name" }, "小滴课堂商城"),
        vue.createElementVNode("text", { class: "app-slogan" }, "正品特卖 限时抢购")
      ]),
      vue.createElementVNode("view", { class: "role-tabs" }, [
        vue.createElementVNode(
          "view",
          {
            class: vue.normalizeClass(["role-tab", { active: $setup.selectedRole === "user" }]),
            onClick: _cache[0] || (_cache[0] = ($event) => $setup.selectedRole = "user")
          },
          [
            vue.createElementVNode("text", { class: "role-icon" }, "👤"),
            vue.createElementVNode("text", { class: "role-text" }, "普通用户")
          ],
          2
          /* CLASS */
        ),
        vue.createElementVNode(
          "view",
          {
            class: vue.normalizeClass(["role-tab", { active: $setup.selectedRole === "seller" }]),
            onClick: _cache[1] || (_cache[1] = ($event) => $setup.selectedRole = "seller")
          },
          [
            vue.createElementVNode("text", { class: "role-icon" }, "🏪"),
            vue.createElementVNode("text", { class: "role-text" }, "商家")
          ],
          2
          /* CLASS */
        ),
        vue.createElementVNode(
          "view",
          {
            class: vue.normalizeClass(["role-tab", { active: $setup.selectedRole === "admin" }]),
            onClick: _cache[2] || (_cache[2] = ($event) => $setup.selectedRole = "admin")
          },
          [
            vue.createElementVNode("text", { class: "role-icon" }, "⚙️"),
            vue.createElementVNode("text", { class: "role-text" }, "管理员")
          ],
          2
          /* CLASS */
        )
      ]),
      vue.createElementVNode("view", { class: "login-form" }, [
        vue.createElementVNode("view", { class: "input-group" }, [
          vue.createElementVNode("text", { class: "input-icon" }, "👤"),
          vue.withDirectives(vue.createElementVNode(
            "input",
            {
              class: "input-field",
              "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.formData.username = $event),
              placeholder: "请输入用户名"
            },
            null,
            512
            /* NEED_PATCH */
          ), [
            [vue.vModelText, $setup.formData.username]
          ])
        ]),
        vue.createElementVNode("view", { class: "input-group" }, [
          vue.createElementVNode("text", { class: "input-icon" }, "🔒"),
          vue.withDirectives(vue.createElementVNode(
            "input",
            {
              class: "input-field",
              "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.formData.password = $event),
              type: "password",
              placeholder: "请输入密码"
            },
            null,
            512
            /* NEED_PATCH */
          ), [
            [vue.vModelText, $setup.formData.password]
          ])
        ]),
        vue.createElementVNode(
          "view",
          {
            class: vue.normalizeClass(["login-btn", { disabled: !$setup.isFormValid }]),
            onClick: $setup.handleLogin
          },
          [
            vue.createElementVNode(
              "text",
              { class: "btn-text" },
              vue.toDisplayString($setup.loading ? "登录中..." : "登 录"),
              1
              /* TEXT */
            )
          ],
          2
          /* CLASS */
        ),
        vue.createElementVNode("view", { class: "register-link" }, [
          vue.createElementVNode("text", {
            class: "link-text",
            onClick: $setup.goRegister
          }, "还没有账号？"),
          vue.createElementVNode("text", {
            class: "link-btn",
            onClick: $setup.goRegister
          }, "立即注册")
        ])
      ])
    ]);
  }
  const PagesLoginLogin = /* @__PURE__ */ _export_sfc(_sfc_main$s, [["render", _sfc_render$r], ["__scopeId", "data-v-cdfe2409"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/pages/login/login.vue"]]);
  const _sfc_main$r = /* @__PURE__ */ vue.defineComponent({
    __name: "register",
    setup(__props, { expose: __expose }) {
      __expose();
      const formData = vue.ref({
        username: "",
        password: "",
        confirmPassword: ""
      });
      const isFormValid = vue.computed(() => {
        return formData.value.username.trim() && formData.value.password.trim() && formData.value.confirmPassword.trim() && formData.value.password === formData.value.confirmPassword;
      });
      async function handleRegister() {
        if (!isFormValid.value)
          return;
        try {
          await register({
            username: formData.value.username,
            password: formData.value.password
          });
          uni.showToast({ title: "注册成功", icon: "success" });
          setTimeout(() => {
            uni.navigateBack();
          }, 1500);
        } catch (e) {
          uni.showToast({ title: "注册失败，请重试", icon: "none" });
        }
      }
      function goLogin() {
        uni.navigateBack();
      }
      const __returned__ = { formData, isFormValid, handleRegister, goLogin };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$q(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "register-page" }, [
      vue.createElementVNode("view", { class: "header" }, [
        vue.createElementVNode("text", { class: "title" }, "用户注册"),
        vue.createElementVNode("text", { class: "subtitle" }, "创建您的账号")
      ]),
      vue.createElementVNode("view", { class: "register-form" }, [
        vue.createElementVNode("view", { class: "input-group" }, [
          vue.createElementVNode("text", { class: "input-icon" }, "👤"),
          vue.withDirectives(vue.createElementVNode(
            "input",
            {
              class: "input-field",
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.formData.username = $event),
              placeholder: "请输入用户名"
            },
            null,
            512
            /* NEED_PATCH */
          ), [
            [vue.vModelText, $setup.formData.username]
          ])
        ]),
        vue.createElementVNode("view", { class: "input-group" }, [
          vue.createElementVNode("text", { class: "input-icon" }, "🔒"),
          vue.withDirectives(vue.createElementVNode(
            "input",
            {
              class: "input-field",
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.formData.password = $event),
              type: "password",
              placeholder: "请输入密码"
            },
            null,
            512
            /* NEED_PATCH */
          ), [
            [vue.vModelText, $setup.formData.password]
          ])
        ]),
        vue.createElementVNode("view", { class: "input-group" }, [
          vue.createElementVNode("text", { class: "input-icon" }, "🔒"),
          vue.withDirectives(vue.createElementVNode(
            "input",
            {
              class: "input-field",
              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.formData.confirmPassword = $event),
              type: "password",
              placeholder: "请确认密码"
            },
            null,
            512
            /* NEED_PATCH */
          ), [
            [vue.vModelText, $setup.formData.confirmPassword]
          ])
        ]),
        vue.createElementVNode(
          "view",
          {
            class: vue.normalizeClass(["register-btn", { disabled: !$setup.isFormValid }]),
            onClick: $setup.handleRegister
          },
          [
            vue.createElementVNode("text", { class: "btn-text" }, "注 册")
          ],
          2
          /* CLASS */
        ),
        vue.createElementVNode("view", { class: "login-link" }, [
          vue.createElementVNode("text", {
            class: "link-text",
            onClick: $setup.goLogin
          }, "已有账号？"),
          vue.createElementVNode("text", {
            class: "link-btn",
            onClick: $setup.goLogin
          }, "立即登录")
        ])
      ])
    ]);
  }
  const PagesRegisterRegister = /* @__PURE__ */ _export_sfc(_sfc_main$r, [["render", _sfc_render$q], ["__scopeId", "data-v-97bb96ad"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/pages/register/register.vue"]]);
  const _sfc_main$q = /* @__PURE__ */ vue.defineComponent({
    __name: "MyLoading",
    props: {
      visible: { type: Boolean, default: true },
      text: { type: String, default: "加载中..." }
    },
    setup(__props, { expose: __expose }) {
      __expose();
      const __returned__ = {};
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$p(_ctx, _cache, $props, $setup, $data, $options) {
    return $props.visible ? (vue.openBlock(), vue.createElementBlock("view", {
      key: 0,
      class: "loading-container"
    }, [
      vue.createElementVNode("view", { class: "loading-spinner" }, [
        vue.createElementVNode("view", { class: "spinner-dot" }),
        vue.createElementVNode("view", { class: "spinner-dot" }),
        vue.createElementVNode("view", { class: "spinner-dot" })
      ]),
      $props.text ? (vue.openBlock(), vue.createElementBlock(
        "text",
        {
          key: 0,
          class: "loading-text"
        },
        vue.toDisplayString($props.text),
        1
        /* TEXT */
      )) : vue.createCommentVNode("v-if", true)
    ])) : vue.createCommentVNode("v-if", true);
  }
  const MyLoading = /* @__PURE__ */ _export_sfc(_sfc_main$q, [["render", _sfc_render$p], ["__scopeId", "data-v-dc1fdd3e"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/components/base/MyLoading.vue"]]);
  const _sfc_main$p = /* @__PURE__ */ vue.defineComponent({
    __name: "list",
    setup(__props, { expose: __expose }) {
      __expose();
      const keyword = vue.ref("");
      const currentSort = vue.ref("default");
      const products = vue.ref([]);
      const loading = vue.ref(false);
      const categoryId = vue.ref(null);
      const page = vue.ref(1);
      const pageSize2 = vue.ref(10);
      const noMore = vue.ref(false);
      const sortOptions = [
        { label: "综合", value: "default" },
        { label: "销量", value: "sales" },
        { label: "价格↑", value: "price_asc" },
        { label: "价格↓", value: "price_desc" }
      ];
      vue.onMounted(() => {
        var _a2;
        const pages = getCurrentPages();
        const currentPage = pages[pages.length - 1];
        const options = ((_a2 = currentPage.$page) == null ? void 0 : _a2.options) || currentPage.options || {};
        if (options.categoryId) {
          categoryId.value = Number(options.categoryId);
        }
        if (options.keyword) {
          keyword.value = options.keyword;
        }
        loadProducts();
      });
      onPullDownRefresh(async () => {
        try {
          await loadProducts();
        } catch (e) {
          formatAppLog("error", "at pagesA/product/list.vue:90", "刷新失败", e);
        } finally {
          uni.stopPullDownRefresh();
        }
      });
      async function loadProducts() {
        loading.value = true;
        page.value = 1;
        noMore.value = false;
        try {
          const list = await getProductList({
            categoryId: categoryId.value || void 0,
            keyword: keyword.value || void 0,
            sort: currentSort.value,
            page: page.value,
            size: pageSize2.value
          });
          products.value = list;
          if (list.length < pageSize2.value) {
            noMore.value = true;
          }
        } catch (e) {
          formatAppLog("error", "at pagesA/product/list.vue:116", "获取商品列表失败", e);
        } finally {
          loading.value = false;
        }
      }
      function changeSort(sort) {
        currentSort.value = sort;
        loadProducts();
      }
      function handleSearch() {
        loadProducts();
      }
      async function loadMore() {
        if (loading.value || noMore.value)
          return;
        loading.value = true;
        try {
          page.value += 1;
          const list = await getProductList({
            categoryId: categoryId.value || void 0,
            keyword: keyword.value || void 0,
            sort: currentSort.value,
            page: page.value,
            size: pageSize2.value
          });
          if (list.length === 0 || list.length < pageSize2.value) {
            noMore.value = true;
          }
          products.value = [...products.value, ...list];
        } catch (e) {
          formatAppLog("error", "at pagesA/product/list.vue:157", "加载更多失败", e);
        } finally {
          loading.value = false;
        }
      }
      const __returned__ = { keyword, currentSort, products, loading, categoryId, page, pageSize: pageSize2, noMore, sortOptions, loadProducts, changeSort, handleSearch, loadMore, SearchBar, MyLoading, MyEmpty, ProductCard };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$o(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "product-list-page" }, [
      vue.createElementVNode("view", { class: "search-section" }, [
        vue.createVNode($setup["SearchBar"], {
          modelValue: $setup.keyword,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.keyword = $event),
          onSearch: $setup.handleSearch
        }, null, 8, ["modelValue"])
      ]),
      vue.createElementVNode("view", { class: "sort-bar" }, [
        (vue.openBlock(), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($setup.sortOptions, (item, i) => {
            return vue.createElementVNode("view", {
              key: i,
              class: vue.normalizeClass(["sort-item", { active: $setup.currentSort === item.value }]),
              onClick: ($event) => $setup.changeSort(item.value)
            }, [
              vue.createElementVNode(
                "text",
                null,
                vue.toDisplayString(item.label),
                1
                /* TEXT */
              )
            ], 10, ["onClick"]);
          }),
          64
          /* STABLE_FRAGMENT */
        ))
      ]),
      vue.createElementVNode(
        "scroll-view",
        {
          "scroll-y": "",
          class: "product-scroll",
          onScrolltolower: $setup.loadMore
        },
        [
          $setup.loading && $setup.products.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 0,
            class: "loading"
          }, [
            vue.createVNode($setup["MyLoading"])
          ])) : $setup.products.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 1,
            class: "empty"
          }, [
            vue.createVNode($setup["MyEmpty"], { text: "暂无商品" })
          ])) : (vue.openBlock(), vue.createElementBlock("view", {
            key: 2,
            class: "product-grid"
          }, [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($setup.products, (item) => {
                return vue.openBlock(), vue.createBlock($setup["ProductCard"], {
                  key: item.id,
                  product: item
                }, null, 8, ["product"]);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ]))
        ],
        32
        /* NEED_HYDRATION */
      )
    ]);
  }
  const PagesAProductList = /* @__PURE__ */ _export_sfc(_sfc_main$p, [["render", _sfc_render$o], ["__scopeId", "data-v-c8a6f8ec"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/pagesA/product/list.vue"]]);
  let systemInfo = null;
  function getSystemInfo$1() {
    if (!systemInfo) {
      systemInfo = uni.getSystemInfoSync();
    }
    return systemInfo;
  }
  function getStatusBarHeight() {
    return getSystemInfo$1().statusBarHeight || 0;
  }
  const _sfc_main$o = /* @__PURE__ */ vue.defineComponent({
    __name: "MyNavBar",
    props: {
      title: { type: String, default: "" },
      showBack: { type: Boolean, default: true }
    },
    setup(__props, { expose: __expose }) {
      __expose();
      const statusBarHeight = vue.ref(getStatusBarHeight());
      const handleBack = () => {
        uni.navigateBack({ delta: 1 });
      };
      const __returned__ = { statusBarHeight, handleBack };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$n(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      vue.Fragment,
      null,
      [
        vue.createElementVNode(
          "view",
          {
            class: "navbar",
            style: vue.normalizeStyle({ paddingTop: $setup.statusBarHeight + "px" })
          },
          [
            vue.createElementVNode("view", { class: "navbar-content" }, [
              $props.showBack ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 0,
                class: "navbar-back",
                onClick: $setup.handleBack
              }, [
                vue.createElementVNode("text", { class: "back-icon" }, "‹")
              ])) : vue.createCommentVNode("v-if", true),
              vue.createElementVNode("view", { class: "navbar-title" }, [
                vue.createElementVNode(
                  "text",
                  { class: "title-text" },
                  vue.toDisplayString($props.title),
                  1
                  /* TEXT */
                )
              ]),
              vue.createElementVNode("view", { class: "navbar-right" }, [
                vue.renderSlot(_ctx.$slots, "right", {}, void 0, true)
              ])
            ])
          ],
          4
          /* STYLE */
        ),
        vue.createElementVNode(
          "view",
          {
            style: vue.normalizeStyle({ height: $setup.statusBarHeight + 44 + "px" })
          },
          null,
          4
          /* STYLE */
        )
      ],
      64
      /* STABLE_FRAGMENT */
    );
  }
  const MyNavBar = /* @__PURE__ */ _export_sfc(_sfc_main$o, [["render", _sfc_render$n], ["__scopeId", "data-v-e328f602"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/components/base/MyNavBar.vue"]]);
  const _sfc_main$n = /* @__PURE__ */ vue.defineComponent({
    __name: "detail",
    setup(__props, { expose: __expose }) {
      __expose();
      const product = vue.ref({});
      const skus = vue.ref([]);
      const selectedSku = vue.ref(null);
      const productImages = vue.ref([]);
      const isDelisted = vue.ref(false);
      const { cartStore, addCart } = useCart();
      const currentPrice = vue.computed(() => {
        var _a2;
        return ((_a2 = selectedSku.value) == null ? void 0 : _a2.price) || product.value.price || 0;
      });
      const cartCount = vue.computed(() => cartStore.totalCount);
      vue.onMounted(async () => {
        var _a2;
        const pages = getCurrentPages();
        const currentPage = pages[pages.length - 1];
        const options = ((_a2 = currentPage.$page) == null ? void 0 : _a2.options) || currentPage.options || {};
        const id = Number(options.id);
        if (id) {
          try {
            const res = await getProductDetail(id);
            product.value = res.product;
            skus.value = res.skus || [];
            productImages.value = (product.value.images || [product.value.mainImage]).filter(Boolean);
            if (skus.value.length > 0) {
              selectedSku.value = skus.value[0];
            }
          } catch (e) {
            formatAppLog("error", "at pagesA/product/detail.vue:131", "获取商品详情失败", e);
            isDelisted.value = true;
          }
        }
      });
      function selectSku(sku) {
        selectedSku.value = sku;
      }
      function handleAddCart() {
        var _a2, _b2;
        if (!selectedSku.value && skus.value.length > 0) {
          uni.showToast({ title: "请选择规格", icon: "none" });
          return;
        }
        addCart({
          id: Date.now(),
          productId: product.value.id,
          skuId: ((_a2 = selectedSku.value) == null ? void 0 : _a2.id) || 0,
          productName: product.value.name,
          image: product.value.mainImage,
          spec: ((_b2 = selectedSku.value) == null ? void 0 : _b2.spec) || "",
          price: currentPrice.value,
          quantity: 1,
          selected: true
        });
      }
      function handleBuyNow() {
        var _a2, _b2;
        if (!selectedSku.value && skus.value.length > 0) {
          uni.showToast({ title: "请选择规格", icon: "none" });
          return;
        }
        cartStore.setBuyNow({
          id: Date.now(),
          productId: product.value.id,
          skuId: ((_a2 = selectedSku.value) == null ? void 0 : _a2.id) || 0,
          productName: product.value.name,
          image: product.value.mainImage,
          spec: ((_b2 = selectedSku.value) == null ? void 0 : _b2.spec) || "",
          price: currentPrice.value,
          quantity: 1,
          selected: true
        });
        uni.navigateTo({ url: "/pagesB/order/confirm" });
      }
      function goHome() {
        uni.switchTab({ url: "/pages/home/home" });
      }
      function goCart() {
        uni.switchTab({ url: "/pages/cart/cart" });
      }
      function goBack() {
        uni.navigateBack({ delta: 1 });
      }
      const __returned__ = { product, skus, selectedSku, productImages, isDelisted, cartStore, addCart, currentPrice, cartCount, selectSku, handleAddCart, handleBuyNow, goHome, goCart, goBack, MyNavBar, MyPrice, MyTag };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$m(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "product-detail-page" }, [
      vue.createVNode($setup["MyNavBar"], {
        title: $setup.isDelisted ? "商品已下架" : $setup.product.name || "商品详情",
        showBack: true
      }, null, 8, ["title"]),
      $setup.isDelisted ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "delisted-overlay"
      }, [
        vue.createElementVNode("text", { class: "delisted-icon" }, "🚫"),
        vue.createElementVNode("text", { class: "delisted-text" }, "该商品已下架"),
        vue.createElementVNode("text", { class: "delisted-hint" }, "商品已被管理员移除，暂不可查看"),
        vue.createElementVNode("view", {
          class: "delisted-btn",
          onClick: $setup.goBack
        }, [
          vue.createElementVNode("text", { class: "delisted-btn-text" }, "返回上一页")
        ])
      ])) : vue.createCommentVNode("v-if", true),
      !$setup.isDelisted ? (vue.openBlock(), vue.createElementBlock(
        vue.Fragment,
        { key: 1 },
        [
          vue.createElementVNode("swiper", {
            class: "product-swiper",
            "indicator-dots": true,
            autoplay: true,
            circular: ""
          }, [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($setup.productImages, (img, i) => {
                return vue.openBlock(), vue.createElementBlock("swiper-item", { key: i }, [
                  vue.createElementVNode("image", {
                    class: "product-image",
                    src: img,
                    mode: "aspectFill"
                  }, null, 8, ["src"])
                ]);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ]),
          vue.createElementVNode("view", { class: "product-info" }, [
            vue.createElementVNode("view", { class: "price-row" }, [
              vue.createVNode($setup["MyPrice"], { price: $setup.currentPrice }, null, 8, ["price"]),
              $setup.product.originalPrice ? (vue.openBlock(), vue.createElementBlock(
                "text",
                {
                  key: 0,
                  class: "original-price"
                },
                "¥" + vue.toDisplayString($setup.product.originalPrice),
                1
                /* TEXT */
              )) : vue.createCommentVNode("v-if", true),
              vue.createElementVNode(
                "text",
                { class: "sales" },
                "已售" + vue.toDisplayString($setup.product.sales || 0) + "件",
                1
                /* TEXT */
              )
            ]),
            vue.createElementVNode(
              "text",
              { class: "product-name" },
              vue.toDisplayString($setup.product.name),
              1
              /* TEXT */
            ),
            $setup.product.tags && $setup.product.tags.length ? (vue.openBlock(), vue.createElementBlock("view", {
              key: 0,
              class: "tags-row"
            }, [
              (vue.openBlock(true), vue.createElementBlock(
                vue.Fragment,
                null,
                vue.renderList($setup.product.tags, (tag, i) => {
                  return vue.openBlock(), vue.createBlock($setup["MyTag"], {
                    key: i,
                    text: tag,
                    type: "hot",
                    size: "small"
                  }, null, 8, ["text"]);
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ])) : vue.createCommentVNode("v-if", true)
          ]),
          vue.createElementVNode("view", { class: "sku-section" }, [
            vue.createElementVNode("view", { class: "sku-title" }, "选择规格"),
            vue.createElementVNode("view", { class: "sku-list" }, [
              (vue.openBlock(true), vue.createElementBlock(
                vue.Fragment,
                null,
                vue.renderList($setup.skus, (sku, i) => {
                  var _a2;
                  return vue.openBlock(), vue.createElementBlock("view", {
                    key: i,
                    class: vue.normalizeClass(["sku-item", { active: ((_a2 = $setup.selectedSku) == null ? void 0 : _a2.id) === sku.id }]),
                    onClick: ($event) => $setup.selectSku(sku)
                  }, [
                    vue.createElementVNode(
                      "text",
                      null,
                      vue.toDisplayString(sku.spec),
                      1
                      /* TEXT */
                    )
                  ], 10, ["onClick"]);
                }),
                128
                /* KEYED_FRAGMENT */
              ))
            ])
          ]),
          vue.createElementVNode("view", { class: "detail-section" }, [
            vue.createElementVNode("view", { class: "detail-title" }, "商品详情"),
            vue.createElementVNode("rich-text", {
              class: "detail-content",
              nodes: $setup.product.description || ""
            }, null, 8, ["nodes"])
          ])
        ],
        64
        /* STABLE_FRAGMENT */
      )) : vue.createCommentVNode("v-if", true),
      !$setup.isDelisted ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 2,
        class: "bottom-bar"
      }, [
        vue.createElementVNode("view", { class: "bar-left" }, [
          vue.createElementVNode("view", {
            class: "bar-icon",
            onClick: $setup.goHome
          }, [
            vue.createElementVNode("text", null, "🏠"),
            vue.createElementVNode("text", { class: "bar-text" }, "首页")
          ]),
          vue.createElementVNode("view", {
            class: "bar-icon",
            onClick: $setup.goCart
          }, [
            vue.createElementVNode("text", null, "🛒"),
            vue.createElementVNode("text", { class: "bar-text" }, "购物车"),
            $setup.cartCount > 0 ? (vue.openBlock(), vue.createElementBlock(
              "view",
              {
                key: 0,
                class: "badge"
              },
              vue.toDisplayString($setup.cartCount),
              1
              /* TEXT */
            )) : vue.createCommentVNode("v-if", true)
          ])
        ]),
        vue.createElementVNode("view", { class: "bar-right" }, [
          vue.createElementVNode("view", {
            class: "add-cart-btn",
            onClick: $setup.handleAddCart
          }, [
            vue.createElementVNode("text", null, "加入购物车")
          ]),
          vue.createElementVNode("view", {
            class: "buy-btn",
            onClick: $setup.handleBuyNow
          }, [
            vue.createElementVNode("text", null, "立即购买")
          ])
        ])
      ])) : vue.createCommentVNode("v-if", true)
    ]);
  }
  const PagesAProductDetail = /* @__PURE__ */ _export_sfc(_sfc_main$n, [["render", _sfc_render$m], ["__scopeId", "data-v-940ba0bc"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/pagesA/product/detail.vue"]]);
  const _sfc_main$m = /* @__PURE__ */ vue.defineComponent({
    __name: "search",
    setup(__props, { expose: __expose }) {
      __expose();
      const keyword = vue.ref("");
      const products = vue.ref([]);
      const loading = vue.ref(false);
      const history = vue.ref([]);
      vue.onMounted(() => {
        const stored = uni.getStorageSync("searchHistory");
        if (stored) {
          try {
            history.value = JSON.parse(stored);
          } catch (e) {
            history.value = [];
          }
        }
      });
      async function handleSearch() {
        if (!keyword.value.trim())
          return;
        addToHistory(keyword.value);
        loading.value = true;
        try {
          products.value = await searchProducts(keyword.value);
        } catch (e) {
          formatAppLog("error", "at pagesA/product/search.vue:82", "搜索失败", e);
        } finally {
          loading.value = false;
        }
      }
      function tapHistory(item) {
        keyword.value = item;
        handleSearch();
      }
      function addToHistory(kw) {
        const index2 = history.value.indexOf(kw);
        if (index2 > -1) {
          history.value.splice(index2, 1);
        }
        history.value.unshift(kw);
        if (history.value.length > 10) {
          history.value = history.value.slice(0, 10);
        }
        uni.setStorageSync("searchHistory", JSON.stringify(history.value));
      }
      function clearHistory() {
        history.value = [];
        uni.removeStorageSync("searchHistory");
      }
      const __returned__ = { keyword, products, loading, history, handleSearch, tapHistory, addToHistory, clearHistory, SearchBar, MyLoading, MyEmpty, ProductCard };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$l(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "search-page" }, [
      vue.createElementVNode("view", { class: "search-section" }, [
        vue.createVNode($setup["SearchBar"], {
          modelValue: $setup.keyword,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.keyword = $event),
          onSearch: $setup.handleSearch,
          "auto-focus": true
        }, null, 8, ["modelValue"])
      ]),
      $setup.history.length > 0 && $setup.products.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "history-section"
      }, [
        vue.createElementVNode("view", { class: "section-header" }, [
          vue.createElementVNode("text", { class: "section-title" }, "搜索历史"),
          vue.createElementVNode("text", {
            class: "clear-btn",
            onClick: $setup.clearHistory
          }, "清空")
        ]),
        vue.createElementVNode("view", { class: "history-list" }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($setup.history, (item, i) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                key: i,
                class: "history-item",
                onClick: ($event) => $setup.tapHistory(item)
              }, [
                vue.createElementVNode(
                  "text",
                  null,
                  vue.toDisplayString(item),
                  1
                  /* TEXT */
                )
              ], 8, ["onClick"]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])
      ])) : vue.createCommentVNode("v-if", true),
      vue.createElementVNode("scroll-view", {
        "scroll-y": "",
        class: "result-scroll"
      }, [
        $setup.loading ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "loading"
        }, [
          vue.createVNode($setup["MyLoading"])
        ])) : $setup.products.length === 0 && $setup.keyword ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 1,
          class: "empty"
        }, [
          vue.createVNode($setup["MyEmpty"], { text: "未找到相关商品" })
        ])) : $setup.products.length > 0 ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 2,
          class: "product-grid"
        }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($setup.products, (item) => {
              return vue.openBlock(), vue.createBlock($setup["ProductCard"], {
                key: item.id,
                product: item
              }, null, 8, ["product"]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])) : vue.createCommentVNode("v-if", true)
      ])
    ]);
  }
  const PagesAProductSearch = /* @__PURE__ */ _export_sfc(_sfc_main$m, [["render", _sfc_render$l], ["__scopeId", "data-v-eb671da4"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/pagesA/product/search.vue"]]);
  function getAddressList() {
    return http.get("/address/list");
  }
  function createOrder(data) {
    return http.post("/order/create", data);
  }
  function getOrderList() {
    return http.get("/order/list");
  }
  function getOrderDetail(id) {
    return http.get(`/order/${id}`);
  }
  function payOrder(data) {
    return http.post("/payment/pay", data);
  }
  const _sfc_main$l = /* @__PURE__ */ vue.defineComponent({
    __name: "confirm",
    setup(__props, { expose: __expose }) {
      __expose();
      const { cartStore } = useCart();
      const address = vue.ref(null);
      const orderItems = vue.ref([]);
      const selectedCoupon = vue.ref(null);
      const remark = vue.ref("");
      const shippingFee = vue.ref(0);
      const goodsTotal = vue.computed(() => {
        return orderItems.value.reduce((sum, i) => sum + i.price * i.quantity, 0);
      });
      const payAmount = vue.computed(() => {
        let total = goodsTotal.value + shippingFee.value;
        if (selectedCoupon.value) {
          total -= selectedCoupon.value.value;
        }
        return Math.max(0, total);
      });
      vue.onMounted(async () => {
        uni.$on("selectCoupon", (coupon) => {
          selectedCoupon.value = coupon;
        });
        if (cartStore.buyNowItem) {
          orderItems.value = [cartStore.buyNowItem];
        } else {
          orderItems.value = cartStore.selectedItems;
        }
        try {
          const list = await getAddressList();
          const defaultAddr = list.find((a) => a.isDefault) || list[0];
          if (defaultAddr) {
            address.value = defaultAddr;
          }
        } catch (e) {
          formatAppLog("error", "at pagesB/order/confirm.vue:133", "获取地址失败", e);
        }
      });
      vue.onUnmounted(() => {
        uni.$off("selectCoupon");
      });
      function selectAddress() {
        uni.navigateTo({ url: "/pagesC/user/address/list?select=1" });
      }
      function selectCoupon() {
        uni.navigateTo({ url: "/pagesC/user/coupon/list?select=1" });
      }
      async function handleSubmit() {
        if (!address.value) {
          uni.showToast({ title: "请选择收货地址", icon: "none" });
          return;
        }
        if (orderItems.value.length === 0) {
          uni.showToast({ title: "请选择商品", icon: "none" });
          return;
        }
        uni.showLoading({ title: "提交订单中..." });
        try {
          const order = await createOrder({
            items: orderItems.value.map((item) => ({
              productId: item.productId,
              skuId: item.skuId,
              productName: item.productName,
              spec: item.spec,
              price: item.price,
              quantity: item.quantity,
              image: item.image
            })),
            addressId: address.value.id,
            consignee: address.value.name,
            phone: address.value.phone,
            address: `${address.value.province}${address.value.city}${address.value.district}${address.value.detail}`,
            remark: remark.value || void 0,
            totalAmount: goodsTotal.value + shippingFee.value,
            payAmount: payAmount.value
          });
          uni.hideLoading();
          if (cartStore.buyNowItem) {
            cartStore.clearBuyNow();
          } else {
            cartStore.clearSelected();
          }
          uni.redirectTo({
            url: `/pagesB/order/pay?orderId=${order.id}&amount=${payAmount.value}`
          });
        } catch (e) {
          uni.hideLoading();
          uni.showToast({ title: "下单失败，请重试", icon: "none" });
          formatAppLog("error", "at pagesB/order/confirm.vue:201", "创建订单失败", e);
        }
      }
      const __returned__ = { cartStore, address, orderItems, selectedCoupon, remark, shippingFee, goodsTotal, payAmount, selectAddress, selectCoupon, handleSubmit, MyPrice };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$k(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "confirm-page" }, [
      vue.createElementVNode("view", {
        class: "address-section",
        onClick: $setup.selectAddress
      }, [
        $setup.address ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "address-info"
        }, [
          vue.createElementVNode("view", { class: "address-header" }, [
            vue.createElementVNode(
              "text",
              { class: "address-name" },
              vue.toDisplayString($setup.address.name),
              1
              /* TEXT */
            ),
            vue.createElementVNode(
              "text",
              { class: "address-phone" },
              vue.toDisplayString($setup.address.phone),
              1
              /* TEXT */
            )
          ]),
          vue.createElementVNode(
            "text",
            { class: "address-detail" },
            vue.toDisplayString($setup.address.province) + vue.toDisplayString($setup.address.city) + vue.toDisplayString($setup.address.district) + vue.toDisplayString($setup.address.detail),
            1
            /* TEXT */
          )
        ])) : (vue.openBlock(), vue.createElementBlock("view", {
          key: 1,
          class: "no-address"
        }, [
          vue.createElementVNode("text", null, "请选择收货地址")
        ])),
        vue.createElementVNode("text", { class: "arrow" }, ">")
      ]),
      vue.createElementVNode("view", { class: "goods-section" }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($setup.orderItems, (item) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              key: item.id,
              class: "goods-item"
            }, [
              vue.createElementVNode("image", {
                class: "goods-image",
                src: item.image,
                mode: "aspectFill"
              }, null, 8, ["src"]),
              vue.createElementVNode("view", { class: "goods-info" }, [
                vue.createElementVNode(
                  "text",
                  { class: "goods-name ellipsis-2" },
                  vue.toDisplayString(item.productName),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode(
                  "text",
                  { class: "goods-spec" },
                  vue.toDisplayString(item.spec),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode("view", { class: "goods-bottom" }, [
                  vue.createVNode($setup["MyPrice"], {
                    price: item.price
                  }, null, 8, ["price"]),
                  vue.createElementVNode(
                    "text",
                    { class: "goods-qty" },
                    "x" + vue.toDisplayString(item.quantity),
                    1
                    /* TEXT */
                  )
                ])
              ])
            ]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ]),
      vue.createElementVNode("view", {
        class: "coupon-section",
        onClick: $setup.selectCoupon
      }, [
        vue.createElementVNode("text", { class: "section-label" }, "优惠券"),
        vue.createElementVNode("view", { class: "coupon-value" }, [
          $setup.selectedCoupon ? (vue.openBlock(), vue.createElementBlock(
            "text",
            { key: 0 },
            "-¥" + vue.toDisplayString($setup.selectedCoupon.value),
            1
            /* TEXT */
          )) : (vue.openBlock(), vue.createElementBlock("text", {
            key: 1,
            class: "no-coupon"
          }, "暂无可用"))
        ]),
        vue.createElementVNode("text", { class: "arrow" }, ">")
      ]),
      vue.createElementVNode("view", { class: "remark-section" }, [
        vue.createElementVNode("text", { class: "section-label" }, "订单备注"),
        vue.withDirectives(vue.createElementVNode(
          "input",
          {
            class: "remark-input",
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.remark = $event),
            placeholder: "选填"
          },
          null,
          512
          /* NEED_PATCH */
        ), [
          [vue.vModelText, $setup.remark]
        ])
      ]),
      vue.createElementVNode("view", { class: "amount-section" }, [
        vue.createElementVNode("view", { class: "amount-row" }, [
          vue.createElementVNode("text", null, "商品金额"),
          vue.createElementVNode(
            "text",
            null,
            "¥" + vue.toDisplayString($setup.goodsTotal),
            1
            /* TEXT */
          )
        ]),
        vue.createElementVNode("view", { class: "amount-row" }, [
          vue.createElementVNode("text", null, "运费"),
          vue.createElementVNode(
            "text",
            null,
            "¥" + vue.toDisplayString($setup.shippingFee),
            1
            /* TEXT */
          )
        ]),
        $setup.selectedCoupon ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "amount-row"
        }, [
          vue.createElementVNode("text", null, "优惠券"),
          vue.createElementVNode(
            "text",
            { class: "discount" },
            "-¥" + vue.toDisplayString($setup.selectedCoupon.value),
            1
            /* TEXT */
          )
        ])) : vue.createCommentVNode("v-if", true),
        vue.createElementVNode("view", { class: "amount-row total" }, [
          vue.createElementVNode("text", null, "实付金额"),
          vue.createVNode($setup["MyPrice"], { price: $setup.payAmount }, null, 8, ["price"])
        ])
      ]),
      vue.createElementVNode("view", { class: "bottom-bar" }, [
        vue.createElementVNode("view", { class: "total-section" }, [
          vue.createElementVNode("text", { class: "total-label" }, "合计："),
          vue.createVNode($setup["MyPrice"], { price: $setup.payAmount }, null, 8, ["price"])
        ]),
        vue.createElementVNode("view", {
          class: "submit-btn",
          onClick: $setup.handleSubmit
        }, [
          vue.createElementVNode("text", null, "提交订单")
        ])
      ])
    ]);
  }
  const PagesBOrderConfirm = /* @__PURE__ */ _export_sfc(_sfc_main$l, [["render", _sfc_render$k], ["__scopeId", "data-v-61710650"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/pagesB/order/confirm.vue"]]);
  const _sfc_main$k = /* @__PURE__ */ vue.defineComponent({
    __name: "pay",
    setup(__props, { expose: __expose }) {
      __expose();
      const amount = vue.ref(0);
      const orderId = vue.ref(0);
      const balance = vue.ref(0);
      const afterBalance = vue.computed(() => Math.max(0, balance.value - amount.value));
      vue.onMounted(() => {
        var _a2, _b2;
        const pages = getCurrentPages();
        const currentPage = pages[pages.length - 1];
        const options = ((_a2 = currentPage.$page) == null ? void 0 : _a2.options) || currentPage.options || {};
        amount.value = Number(options.amount) || 0;
        orderId.value = Number(options.orderId) || 0;
        const userStore = useUserStore();
        balance.value = ((_b2 = userStore.userInfo) == null ? void 0 : _b2.balance) || 0;
      });
      async function handlePay() {
        var _a2;
        if (balance.value < amount.value) {
          uni.showToast({ title: "余额不足", icon: "none" });
          return;
        }
        uni.showLoading({ title: "支付中..." });
        try {
          const res = await payOrder({ orderId: orderId.value, amount: amount.value });
          uni.hideLoading();
          if (res.success) {
            const userStore = useUserStore();
            if (((_a2 = userStore.userInfo) == null ? void 0 : _a2.balance) !== void 0) {
              userStore.userInfo.balance -= amount.value;
            }
            uni.showToast({ title: "支付成功", icon: "success" });
            setTimeout(() => {
              uni.redirectTo({ url: "/pagesB/order/list" });
            }, 1500);
          } else {
            uni.showToast({ title: "支付失败", icon: "none" });
          }
        } catch (e) {
          uni.hideLoading();
          uni.showToast({ title: "支付异常", icon: "none" });
        }
      }
      const __returned__ = { amount, orderId, balance, afterBalance, handlePay };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$j(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "pay-page" }, [
      vue.createElementVNode("view", { class: "pay-header" }, [
        vue.createElementVNode("text", { class: "pay-title" }, "确认支付"),
        vue.createElementVNode("view", { class: "pay-amount" }, [
          vue.createElementVNode("text", { class: "pay-symbol" }, "¥"),
          vue.createElementVNode(
            "text",
            { class: "pay-value" },
            vue.toDisplayString($setup.amount),
            1
            /* TEXT */
          )
        ])
      ]),
      vue.createElementVNode("view", { class: "balance-section" }, [
        vue.createElementVNode("view", { class: "balance-row" }, [
          vue.createElementVNode("text", { class: "balance-label" }, "账户余额"),
          vue.createElementVNode(
            "text",
            { class: "balance-value" },
            "¥" + vue.toDisplayString($setup.balance.toFixed(2)),
            1
            /* TEXT */
          )
        ]),
        vue.createElementVNode("view", { class: "balance-row" }, [
          vue.createElementVNode("text", { class: "balance-label" }, "支付后余额"),
          vue.createElementVNode(
            "text",
            {
              class: vue.normalizeClass(["balance-after", { insufficient: $setup.balance < $setup.amount }])
            },
            " ¥" + vue.toDisplayString($setup.afterBalance.toFixed(2)),
            3
            /* TEXT, CLASS */
          )
        ])
      ]),
      vue.createElementVNode("view", { class: "pay-methods" }, [
        vue.createElementVNode("view", { class: "pay-method active" }, [
          vue.createElementVNode("view", { class: "method-info" }, [
            vue.createElementVNode("text", { class: "method-icon" }, "💰"),
            vue.createElementVNode("text", { class: "method-name" }, "余额支付")
          ]),
          vue.createElementVNode("view", { class: "method-check" }, [
            vue.createElementVNode("text", { class: "check-icon" }, "✓")
          ])
        ])
      ]),
      $setup.balance < $setup.amount ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "insufficient-tip"
      }, [
        vue.createElementVNode("text", null, "余额不足，请先充值")
      ])) : (vue.openBlock(), vue.createElementBlock("view", {
        key: 1,
        class: "pay-btn",
        onClick: $setup.handlePay
      }, [
        vue.createElementVNode("text", null, "确认支付")
      ]))
    ]);
  }
  const PagesBOrderPay = /* @__PURE__ */ _export_sfc(_sfc_main$k, [["render", _sfc_render$j], ["__scopeId", "data-v-9a17b705"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/pagesB/order/pay.vue"]]);
  function getStatusText(status) {
    const statusMap = {
      pending_payment: "待支付",
      pending_ship: "待发货",
      pending_receipt: "待收货",
      completed: "已完成",
      cancelled: "已取消"
    };
    return statusMap[status] || status;
  }
  function getStatusColor(status) {
    const colorMap = {
      pending_payment: "#FF6A00",
      pending_ship: "#2575FC",
      pending_receipt: "#00B578",
      completed: "#909399",
      cancelled: "#909399"
    };
    return colorMap[status] || "#909399";
  }
  function parseOrderItems(items) {
    if (Array.isArray(items))
      return items;
    if (typeof items === "string") {
      try {
        return JSON.parse(items);
      } catch {
        return [];
      }
    }
    return [];
  }
  const _sfc_main$j = /* @__PURE__ */ vue.defineComponent({
    __name: "OrderCard",
    props: {
      order: { type: Object, required: true }
    },
    emits: ["pay", "confirm", "cancel"],
    setup(__props, { expose: __expose }) {
      __expose();
      const props = __props;
      const orderItems = vue.computed(() => parseOrderItems(props.order.items));
      const statusText = vue.computed(() => getStatusText(props.order.status));
      const statusColor = vue.computed(() => getStatusColor(props.order.status));
      const totalCount = vue.computed(() => orderItems.value.reduce((sum, i) => sum + i.quantity, 0));
      const handleTap = () => {
        uni.navigateTo({ url: `/pagesB/order/detail?id=${props.order.id}` });
      };
      const __returned__ = { props, orderItems, statusText, statusColor, totalCount, handleTap };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$i(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", {
      class: "order-card",
      onClick: $setup.handleTap
    }, [
      vue.createElementVNode("view", { class: "order-header" }, [
        vue.createElementVNode(
          "text",
          { class: "order-no" },
          "订单号：" + vue.toDisplayString($props.order.orderNo),
          1
          /* TEXT */
        ),
        vue.createElementVNode(
          "text",
          {
            class: "order-status",
            style: vue.normalizeStyle({ color: $setup.statusColor })
          },
          vue.toDisplayString($setup.statusText),
          5
          /* TEXT, STYLE */
        )
      ]),
      vue.createElementVNode("view", { class: "order-items" }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($setup.orderItems, (item, i) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              key: i,
              class: "order-item"
            }, [
              vue.createElementVNode("image", {
                class: "item-image",
                src: item.image,
                mode: "aspectFill"
              }, null, 8, ["src"]),
              vue.createElementVNode("view", { class: "item-info" }, [
                vue.createElementVNode(
                  "text",
                  { class: "item-name ellipsis" },
                  vue.toDisplayString(item.productName),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode(
                  "text",
                  { class: "item-spec" },
                  vue.toDisplayString(item.spec),
                  1
                  /* TEXT */
                )
              ]),
              vue.createElementVNode("view", { class: "item-right" }, [
                vue.createElementVNode(
                  "text",
                  { class: "item-price" },
                  "¥" + vue.toDisplayString(item.price),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode(
                  "text",
                  { class: "item-qty" },
                  "x" + vue.toDisplayString(item.quantity),
                  1
                  /* TEXT */
                )
              ])
            ]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ]),
      vue.createElementVNode("view", { class: "order-footer" }, [
        vue.createElementVNode("text", { class: "total-text" }, [
          vue.createTextVNode(
            "共" + vue.toDisplayString($setup.totalCount) + "件 合计：",
            1
            /* TEXT */
          ),
          vue.createElementVNode(
            "text",
            { class: "total-price" },
            "¥" + vue.toDisplayString($props.order.payAmount || $props.order.totalAmount),
            1
            /* TEXT */
          )
        ]),
        vue.createElementVNode("view", { class: "order-actions" }, [
          $props.order.status === "pending_payment" ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 0,
            class: "action-btn",
            onClick: _cache[0] || (_cache[0] = vue.withModifiers(($event) => _ctx.$emit("cancel"), ["stop"]))
          }, [
            vue.createElementVNode("text", null, "取消订单")
          ])) : vue.createCommentVNode("v-if", true),
          $props.order.status === "pending_payment" ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 1,
            class: "action-btn primary",
            onClick: _cache[1] || (_cache[1] = vue.withModifiers(($event) => _ctx.$emit("pay"), ["stop"]))
          }, [
            vue.createElementVNode("text", null, "去支付")
          ])) : vue.createCommentVNode("v-if", true),
          $props.order.status === "pending_receipt" ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 2,
            class: "action-btn primary",
            onClick: _cache[2] || (_cache[2] = vue.withModifiers(($event) => _ctx.$emit("confirm"), ["stop"]))
          }, [
            vue.createElementVNode("text", null, "确认收货")
          ])) : vue.createCommentVNode("v-if", true)
        ])
      ])
    ]);
  }
  const OrderCard = /* @__PURE__ */ _export_sfc(_sfc_main$j, [["render", _sfc_render$i], ["__scopeId", "data-v-6bfa63af"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/components/business/OrderCard.vue"]]);
  function useOrder() {
    const orderList = vue.ref([]);
    const currentOrder = vue.ref(null);
    const loading = vue.ref(false);
    async function fetchOrders() {
      loading.value = true;
      try {
        orderList.value = await getOrderList();
      } catch (e) {
        formatAppLog("error", "at composables/useOrder.ts:17", "获取订单列表失败", e);
      } finally {
        loading.value = false;
      }
    }
    async function fetchOrderDetail(id) {
      loading.value = true;
      try {
        currentOrder.value = await getOrderDetail(id);
      } catch (e) {
        formatAppLog("error", "at composables/useOrder.ts:28", "获取订单详情失败", e);
      } finally {
        loading.value = false;
      }
    }
    function payOrder2(orderId, amount) {
      const params = `orderId=${orderId}${amount ? "&amount=" + amount : ""}`;
      uni.navigateTo({ url: `/pagesB/order/pay?${params}` });
    }
    function cancelOrder2(orderId) {
      uni.showModal({
        title: "提示",
        content: "确定取消该订单吗？",
        success: (res) => {
          if (res.confirm) {
            http.post(`/order/cancel/${orderId}`).then(() => {
              fetchOrders();
              uni.showToast({ title: "订单已取消", icon: "success" });
            }).catch(() => {
              uni.showToast({ title: "操作失败", icon: "none" });
            });
          }
        }
      });
    }
    function confirmReceive(orderId) {
      uni.showModal({
        title: "提示",
        content: "确认收货吗？",
        success: (res) => {
          if (res.confirm) {
            http.post(`/order/confirm/${orderId}`).then(() => {
              fetchOrders();
              uni.showToast({ title: "已确认收货", icon: "success" });
            }).catch(() => {
              uni.showToast({ title: "操作失败", icon: "none" });
            });
          }
        }
      });
    }
    return {
      orderList,
      currentOrder,
      loading,
      fetchOrders,
      fetchOrderDetail,
      payOrder: payOrder2,
      cancelOrder: cancelOrder2,
      confirmReceive,
      parseOrderItems,
      getStatusText,
      getStatusColor
    };
  }
  const _sfc_main$i = /* @__PURE__ */ vue.defineComponent({
    __name: "list",
    setup(__props, { expose: __expose }) {
      __expose();
      const { orderList, loading, fetchOrders, payOrder: payOrder2, confirmReceive, cancelOrder: cancelOrder2 } = useOrder();
      const currentTab = vue.ref("all");
      const tabs = [
        { label: "全部", value: "all" },
        { label: "待付款", value: "pending_payment" },
        { label: "待发货", value: "pending_ship" },
        { label: "待收货", value: "pending_receipt" },
        { label: "已完成", value: "completed" }
      ];
      const filteredOrders = vue.computed(() => {
        if (currentTab.value === "all")
          return orderList.value;
        return orderList.value.filter((o) => o.status === currentTab.value);
      });
      vue.onMounted(() => {
        fetchOrders();
      });
      onPullDownRefresh(async () => {
        try {
          await Promise.resolve(fetchOrders());
        } catch (e) {
          formatAppLog("error", "at pagesB/order/list.vue:72", "刷新失败", e);
        } finally {
          uni.stopPullDownRefresh();
        }
      });
      function changeTab(value) {
        currentTab.value = value;
      }
      const __returned__ = { orderList, loading, fetchOrders, payOrder: payOrder2, confirmReceive, cancelOrder: cancelOrder2, currentTab, tabs, filteredOrders, changeTab, MyLoading, MyEmpty, OrderCard };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$h(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "order-list-page" }, [
      vue.createElementVNode("view", { class: "tab-bar" }, [
        (vue.openBlock(), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($setup.tabs, (tab, i) => {
            return vue.createElementVNode("view", {
              key: i,
              class: vue.normalizeClass(["tab-item", { active: $setup.currentTab === tab.value }]),
              onClick: ($event) => $setup.changeTab(tab.value)
            }, [
              vue.createElementVNode(
                "text",
                null,
                vue.toDisplayString(tab.label),
                1
                /* TEXT */
              )
            ], 10, ["onClick"]);
          }),
          64
          /* STABLE_FRAGMENT */
        ))
      ]),
      vue.createElementVNode("scroll-view", {
        "scroll-y": "",
        class: "order-scroll"
      }, [
        $setup.loading ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "loading"
        }, [
          vue.createVNode($setup["MyLoading"])
        ])) : $setup.filteredOrders.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 1,
          class: "empty"
        }, [
          vue.createVNode($setup["MyEmpty"], { text: "暂无订单" })
        ])) : (vue.openBlock(), vue.createElementBlock("view", { key: 2 }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($setup.filteredOrders, (order) => {
              return vue.openBlock(), vue.createBlock($setup["OrderCard"], {
                key: order.id,
                order,
                onPay: ($event) => $setup.payOrder(order.id, order.payAmount || order.totalAmount),
                onConfirm: ($event) => $setup.confirmReceive(order.id),
                onCancel: ($event) => $setup.cancelOrder(order.id)
              }, null, 8, ["order", "onPay", "onConfirm", "onCancel"]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ]))
      ])
    ]);
  }
  const PagesBOrderList = /* @__PURE__ */ _export_sfc(_sfc_main$i, [["render", _sfc_render$h], ["__scopeId", "data-v-6666b02d"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/pagesB/order/list.vue"]]);
  const _sfc_main$h = /* @__PURE__ */ vue.defineComponent({
    __name: "detail",
    setup(__props, { expose: __expose }) {
      __expose();
      const { currentOrder, fetchOrderDetail, cancelOrder: cancelOrder2, confirmReceive } = useOrder();
      const order = vue.computed(() => currentOrder.value);
      const orderItems = vue.computed(() => order.value ? parseOrderItems(order.value.items) : []);
      vue.onMounted(() => {
        var _a2;
        const pages = getCurrentPages();
        const currentPage = pages[pages.length - 1];
        const options = ((_a2 = currentPage.$page) == null ? void 0 : _a2.options) || currentPage.options || {};
        const id = Number(options.id);
        if (id) {
          fetchOrderDetail(id);
        }
      });
      function handlePay() {
        if (!order.value)
          return;
        uni.navigateTo({
          url: `/pagesB/order/pay?amount=${order.value.payAmount}&orderId=${order.value.id}`
        });
      }
      function handleCancel() {
        if (!order.value)
          return;
        cancelOrder2(order.value.id);
      }
      function handleConfirmReceive() {
        if (!order.value)
          return;
        confirmReceive(order.value.id);
      }
      function handleRepurchase() {
        if (!order.value || orderItems.value.length === 0)
          return;
        const firstItem = orderItems.value[0];
        uni.navigateTo({ url: `/pagesA/product/detail?id=${firstItem.productId}` });
      }
      const __returned__ = { currentOrder, fetchOrderDetail, cancelOrder: cancelOrder2, confirmReceive, order, orderItems, handlePay, handleCancel, handleConfirmReceive, handleRepurchase, MyPrice, get getStatusText() {
        return getStatusText;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$g(_ctx, _cache, $props, $setup, $data, $options) {
    return $setup.order ? (vue.openBlock(), vue.createElementBlock("view", {
      key: 0,
      class: "order-detail-page"
    }, [
      vue.createElementVNode("view", { class: "status-section" }, [
        vue.createElementVNode(
          "text",
          { class: "status-text" },
          vue.toDisplayString($setup.getStatusText($setup.order.status)),
          1
          /* TEXT */
        )
      ]),
      vue.createElementVNode("view", { class: "address-section" }, [
        vue.createElementVNode("view", { class: "address-info" }, [
          vue.createElementVNode("view", { class: "address-header" }, [
            vue.createElementVNode(
              "text",
              { class: "address-name" },
              vue.toDisplayString($setup.order.consignee),
              1
              /* TEXT */
            ),
            vue.createElementVNode(
              "text",
              { class: "address-phone" },
              vue.toDisplayString($setup.order.phone),
              1
              /* TEXT */
            )
          ]),
          vue.createElementVNode(
            "text",
            { class: "address-detail" },
            vue.toDisplayString($setup.order.address),
            1
            /* TEXT */
          )
        ])
      ]),
      vue.createElementVNode("view", { class: "goods-section" }, [
        (vue.openBlock(true), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($setup.orderItems, (item, i) => {
            return vue.openBlock(), vue.createElementBlock("view", {
              key: i,
              class: "goods-item"
            }, [
              vue.createElementVNode("image", {
                class: "goods-image",
                src: item.image,
                mode: "aspectFill"
              }, null, 8, ["src"]),
              vue.createElementVNode("view", { class: "goods-info" }, [
                vue.createElementVNode(
                  "text",
                  { class: "goods-name ellipsis" },
                  vue.toDisplayString(item.productName),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode(
                  "text",
                  { class: "goods-spec" },
                  vue.toDisplayString(item.spec),
                  1
                  /* TEXT */
                )
              ]),
              vue.createElementVNode("view", { class: "goods-right" }, [
                vue.createVNode($setup["MyPrice"], {
                  price: item.price
                }, null, 8, ["price"]),
                vue.createElementVNode(
                  "text",
                  { class: "goods-qty" },
                  "x" + vue.toDisplayString(item.quantity),
                  1
                  /* TEXT */
                )
              ])
            ]);
          }),
          128
          /* KEYED_FRAGMENT */
        ))
      ]),
      vue.createElementVNode("view", { class: "info-section" }, [
        vue.createElementVNode("view", { class: "info-row" }, [
          vue.createElementVNode("text", { class: "info-label" }, "订单编号"),
          vue.createElementVNode(
            "text",
            { class: "info-value" },
            vue.toDisplayString($setup.order.orderNo),
            1
            /* TEXT */
          )
        ]),
        vue.createElementVNode("view", { class: "info-row" }, [
          vue.createElementVNode("text", { class: "info-label" }, "下单时间"),
          vue.createElementVNode(
            "text",
            { class: "info-value" },
            vue.toDisplayString($setup.order.createTime),
            1
            /* TEXT */
          )
        ]),
        vue.createElementVNode("view", { class: "info-row" }, [
          vue.createElementVNode("text", { class: "info-label" }, "支付方式"),
          vue.createElementVNode(
            "text",
            { class: "info-value" },
            vue.toDisplayString($setup.order.paymentMethod || "余额支付"),
            1
            /* TEXT */
          )
        ]),
        vue.createElementVNode("view", { class: "info-row" }, [
          vue.createElementVNode("text", { class: "info-label" }, "订单备注"),
          vue.createElementVNode(
            "text",
            { class: "info-value" },
            vue.toDisplayString($setup.order.remark || "无"),
            1
            /* TEXT */
          )
        ])
      ]),
      vue.createElementVNode("view", { class: "amount-section" }, [
        vue.createElementVNode("view", { class: "amount-row" }, [
          vue.createElementVNode("text", null, "商品金额"),
          vue.createElementVNode(
            "text",
            null,
            "¥" + vue.toDisplayString($setup.order.totalAmount),
            1
            /* TEXT */
          )
        ]),
        vue.createElementVNode("view", { class: "amount-row" }, [
          vue.createElementVNode("text", null, "运费"),
          vue.createElementVNode("text", null, "¥0")
        ]),
        vue.createElementVNode("view", { class: "amount-row total" }, [
          vue.createElementVNode("text", null, "实付金额"),
          vue.createVNode($setup["MyPrice"], {
            price: $setup.order.payAmount
          }, null, 8, ["price"])
        ])
      ]),
      $setup.order.status === "pending_payment" || $setup.order.status === "pending_receipt" || $setup.order.status === "completed" ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "bottom-bar"
      }, [
        $setup.order.status === "pending_payment" ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "cancel-btn",
          onClick: $setup.handleCancel
        }, [
          vue.createElementVNode("text", null, "取消订单")
        ])) : vue.createCommentVNode("v-if", true),
        $setup.order.status === "pending_payment" ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 1,
          class: "pay-btn",
          onClick: $setup.handlePay
        }, [
          vue.createElementVNode("text", null, "立即支付")
        ])) : vue.createCommentVNode("v-if", true),
        $setup.order.status === "pending_receipt" ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 2,
          class: "pay-btn",
          onClick: $setup.handleConfirmReceive
        }, [
          vue.createElementVNode("text", null, "确认收货")
        ])) : vue.createCommentVNode("v-if", true),
        $setup.order.status === "completed" ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 3,
          class: "pay-btn",
          onClick: $setup.handleRepurchase
        }, [
          vue.createElementVNode("text", null, "再次购买")
        ])) : vue.createCommentVNode("v-if", true)
      ])) : vue.createCommentVNode("v-if", true)
    ])) : vue.createCommentVNode("v-if", true);
  }
  const PagesBOrderDetail = /* @__PURE__ */ _export_sfc(_sfc_main$h, [["render", _sfc_render$g], ["__scopeId", "data-v-ae0219ae"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/pagesB/order/detail.vue"]]);
  const _sfc_main$g = /* @__PURE__ */ vue.defineComponent({
    __name: "AddressCard",
    props: {
      address: { type: Object, required: true },
      active: { type: Boolean, default: false },
      showEdit: { type: Boolean, default: false }
    },
    emits: ["select", "edit"],
    setup(__props, { expose: __expose }) {
      __expose();
      const __returned__ = {};
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$f(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock(
      "view",
      {
        class: vue.normalizeClass(["address-card", { active: $props.active }]),
        onClick: _cache[1] || (_cache[1] = ($event) => _ctx.$emit("select"))
      },
      [
        vue.createElementVNode("view", { class: "address-info" }, [
          vue.createElementVNode("view", { class: "address-header" }, [
            vue.createElementVNode(
              "text",
              { class: "address-name" },
              vue.toDisplayString($props.address.name),
              1
              /* TEXT */
            ),
            vue.createElementVNode(
              "text",
              { class: "address-phone" },
              vue.toDisplayString($props.address.phone),
              1
              /* TEXT */
            ),
            $props.address.isDefault ? (vue.openBlock(), vue.createElementBlock("text", {
              key: 0,
              class: "default-tag"
            }, "默认")) : vue.createCommentVNode("v-if", true)
          ]),
          vue.createElementVNode(
            "text",
            { class: "address-detail" },
            vue.toDisplayString($props.address.province) + vue.toDisplayString($props.address.city) + vue.toDisplayString($props.address.district) + vue.toDisplayString($props.address.detail),
            1
            /* TEXT */
          )
        ]),
        $props.showEdit ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "address-edit",
          onClick: _cache[0] || (_cache[0] = vue.withModifiers(($event) => _ctx.$emit("edit"), ["stop"]))
        }, [
          vue.createElementVNode("text", { class: "edit-icon" }, "✎")
        ])) : vue.createCommentVNode("v-if", true)
      ],
      2
      /* CLASS */
    );
  }
  const AddressCard = /* @__PURE__ */ _export_sfc(_sfc_main$g, [["render", _sfc_render$f], ["__scopeId", "data-v-032bfe9b"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/components/business/AddressCard.vue"]]);
  const _sfc_main$f = /* @__PURE__ */ vue.defineComponent({
    __name: "list",
    setup(__props, { expose: __expose }) {
      __expose();
      const addresses = vue.ref([]);
      vue.onMounted(async () => {
        try {
          addresses.value = await getAddressList();
        } catch (e) {
          formatAppLog("error", "at pagesC/user/address/list.vue:38", "获取地址列表失败", e);
        }
      });
      function selectAddress(addr) {
        var _a2;
        const pages = getCurrentPages();
        const currentPage = pages[pages.length - 1];
        const options = ((_a2 = currentPage.$page) == null ? void 0 : _a2.options) || currentPage.options || {};
        if (options.select === "1") {
          uni.$emit("selectAddress", addr);
          uni.navigateBack();
        }
      }
      function editAddress(addr) {
        uni.showToast({ title: "编辑功能开发中", icon: "none" });
      }
      function addAddress() {
        uni.showToast({ title: "新增功能开发中", icon: "none" });
      }
      const __returned__ = { addresses, selectAddress, editAddress, addAddress, MyEmpty, AddressCard };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$e(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "address-list-page" }, [
      vue.createElementVNode("scroll-view", {
        "scroll-y": "",
        class: "address-scroll"
      }, [
        $setup.addresses.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "empty"
        }, [
          vue.createVNode($setup["MyEmpty"], { text: "暂无收货地址" })
        ])) : (vue.openBlock(), vue.createElementBlock("view", {
          key: 1,
          class: "address-list"
        }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($setup.addresses, (addr) => {
              return vue.openBlock(), vue.createBlock($setup["AddressCard"], {
                key: addr.id,
                address: addr,
                "show-edit": true,
                onSelect: ($event) => $setup.selectAddress(addr),
                onEdit: ($event) => $setup.editAddress(addr)
              }, null, 8, ["address", "onSelect", "onEdit"]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ]))
      ]),
      vue.createElementVNode("view", {
        class: "add-btn",
        onClick: $setup.addAddress
      }, [
        vue.createElementVNode("text", null, "+ 新增收货地址")
      ])
    ]);
  }
  const PagesCUserAddressList = /* @__PURE__ */ _export_sfc(_sfc_main$f, [["render", _sfc_render$e], ["__scopeId", "data-v-279abf6b"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/pagesC/user/address/list.vue"]]);
  const _sfc_main$e = /* @__PURE__ */ vue.defineComponent({
    __name: "profile",
    setup(__props, { expose: __expose }) {
      __expose();
      const userStore = useUserStore();
      const form = vue.reactive({
        nickname: "",
        phone: "",
        avatar: ""
      });
      vue.onMounted(() => {
        if (userStore.userInfo) {
          form.nickname = userStore.userInfo.nickname || "";
          form.phone = userStore.userInfo.phone || "";
          form.avatar = userStore.userInfo.avatar || "";
        }
      });
      function handleChangeAvatar() {
        uni.showToast({ title: "头像上传功能开发中", icon: "none" });
      }
      async function handleSave() {
        if (!form.nickname.trim()) {
          uni.showToast({ title: "昵称不能为空", icon: "none" });
          return;
        }
        if (form.phone && !/^1\d{10}$/.test(form.phone)) {
          uni.showToast({ title: "手机号格式不正确", icon: "none" });
          return;
        }
        try {
          await userStore.updateProfile({
            nickname: form.nickname.trim(),
            phone: form.phone,
            avatar: form.avatar
          });
          uni.showToast({ title: "保存成功", icon: "success" });
          setTimeout(() => {
            uni.navigateBack();
          }, 1500);
        } catch (e) {
          formatAppLog("error", "at pagesC/user/profile.vue:100", "更新资料失败", e);
        }
      }
      const __returned__ = { userStore, form, handleChangeAvatar, handleSave, MyNavBar, ImageWithFallback };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$d(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "profile-page" }, [
      vue.createVNode($setup["MyNavBar"], {
        title: "个人信息",
        showBack: true
      }),
      vue.createElementVNode("view", { class: "avatar-section" }, [
        vue.createElementVNode("view", {
          class: "avatar-wrapper",
          onClick: $setup.handleChangeAvatar
        }, [
          vue.createVNode($setup["ImageWithFallback"], {
            src: $setup.form.avatar || $setup.userStore.avatar,
            mode: "aspectFill",
            width: "140rpx",
            height: "140rpx"
          }, null, 8, ["src"]),
          vue.createElementVNode("view", { class: "avatar-overlay" }, [
            vue.createElementVNode("text", { class: "avatar-edit-icon" }, "编辑")
          ])
        ])
      ]),
      vue.createElementVNode("view", { class: "form-section" }, [
        vue.createElementVNode("view", { class: "form-item" }, [
          vue.createElementVNode("text", { class: "form-label" }, "昵称"),
          vue.withDirectives(vue.createElementVNode(
            "input",
            {
              class: "form-input",
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.form.nickname = $event),
              placeholder: "请输入昵称",
              maxlength: "20"
            },
            null,
            512
            /* NEED_PATCH */
          ), [
            [vue.vModelText, $setup.form.nickname]
          ])
        ]),
        vue.createElementVNode("view", { class: "form-item" }, [
          vue.createElementVNode("text", { class: "form-label" }, "手机号"),
          vue.withDirectives(vue.createElementVNode(
            "input",
            {
              class: "form-input",
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.form.phone = $event),
              placeholder: "请输入手机号",
              type: "number",
              maxlength: "11"
            },
            null,
            512
            /* NEED_PATCH */
          ), [
            [vue.vModelText, $setup.form.phone]
          ])
        ])
      ]),
      vue.createElementVNode("view", {
        class: "save-btn",
        onClick: $setup.handleSave
      }, [
        vue.createElementVNode("text", { class: "save-text" }, "保存")
      ])
    ]);
  }
  const PagesCUserProfile = /* @__PURE__ */ _export_sfc(_sfc_main$e, [["render", _sfc_render$d], ["__scopeId", "data-v-319089d1"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/pagesC/user/profile.vue"]]);
  const _sfc_main$d = /* @__PURE__ */ vue.defineComponent({
    __name: "CouponCard",
    props: {
      coupon: { type: Object, required: true }
    },
    setup(__props, { expose: __expose }) {
      __expose();
      const props = __props;
      const statusText = vue.computed(() => {
        const map = { 0: "未开始", 1: "可使用", 2: "已过期" };
        return map[props.coupon.status] || "";
      });
      const statusClass = vue.computed(() => {
        const map = { 0: "pending", 1: "active", 2: "expired" };
        return map[props.coupon.status] || "";
      });
      const __returned__ = { props, statusText, statusClass };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$c(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "coupon-card" }, [
      vue.createElementVNode("view", { class: "coupon-left" }, [
        vue.createElementVNode("view", { class: "coupon-amount" }, [
          vue.createElementVNode("text", { class: "coupon-symbol" }, "¥"),
          vue.createElementVNode(
            "text",
            { class: "coupon-value" },
            vue.toDisplayString($props.coupon.value),
            1
            /* TEXT */
          )
        ]),
        vue.createElementVNode(
          "text",
          { class: "coupon-condition" },
          "满" + vue.toDisplayString($props.coupon.minAmount) + "可用",
          1
          /* TEXT */
        )
      ]),
      vue.createElementVNode("view", { class: "coupon-right" }, [
        vue.createElementVNode(
          "text",
          { class: "coupon-name" },
          vue.toDisplayString($props.coupon.name),
          1
          /* TEXT */
        ),
        vue.createElementVNode(
          "text",
          { class: "coupon-time" },
          vue.toDisplayString($props.coupon.startTime) + " ~ " + vue.toDisplayString($props.coupon.endTime),
          1
          /* TEXT */
        ),
        vue.createElementVNode(
          "view",
          {
            class: vue.normalizeClass(["coupon-status", $setup.statusClass])
          },
          [
            vue.createElementVNode(
              "text",
              null,
              vue.toDisplayString($setup.statusText),
              1
              /* TEXT */
            )
          ],
          2
          /* CLASS */
        )
      ])
    ]);
  }
  const CouponCard = /* @__PURE__ */ _export_sfc(_sfc_main$d, [["render", _sfc_render$c], ["__scopeId", "data-v-e17c5dfc"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/components/business/CouponCard.vue"]]);
  function getCoupons() {
    return http.get("/promotion/coupons");
  }
  function useCoupon() {
    const couponList = vue.ref([]);
    const loading = vue.ref(false);
    async function fetchCoupons() {
      loading.value = true;
      try {
        couponList.value = await getCoupons();
      } catch (e) {
        formatAppLog("error", "at composables/useCoupon.ts:14", "获取优惠券失败", e);
      } finally {
        loading.value = false;
      }
    }
    async function claimCoupon2(couponId) {
      try {
        await claimCoupon2(couponId);
        uni.showToast({ title: "领取成功", icon: "success" });
      } catch (e) {
        uni.showToast({ title: "领取失败，请重试", icon: "none" });
      }
    }
    function useCouponOnOrder(couponId) {
      uni.$emit("selectCoupon", couponId);
      uni.navigateBack();
    }
    return {
      couponList,
      loading,
      fetchCoupons,
      claimCoupon: claimCoupon2,
      useCouponOnOrder
    };
  }
  const _sfc_main$c = /* @__PURE__ */ vue.defineComponent({
    __name: "list",
    setup(__props, { expose: __expose }) {
      __expose();
      const { couponList, loading, fetchCoupons } = useCoupon();
      vue.onMounted(() => {
        fetchCoupons();
      });
      const __returned__ = { couponList, loading, fetchCoupons, MyLoading, MyEmpty, CouponCard };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$b(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "coupon-list-page" }, [
      vue.createElementVNode("scroll-view", {
        "scroll-y": "",
        class: "coupon-scroll"
      }, [
        $setup.loading ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "loading"
        }, [
          vue.createVNode($setup["MyLoading"])
        ])) : $setup.couponList.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 1,
          class: "empty"
        }, [
          vue.createVNode($setup["MyEmpty"], { text: "暂无优惠券" })
        ])) : (vue.openBlock(), vue.createElementBlock("view", { key: 2 }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($setup.couponList, (coupon) => {
              return vue.openBlock(), vue.createBlock($setup["CouponCard"], {
                key: coupon.id,
                coupon
              }, null, 8, ["coupon"]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ]))
      ])
    ]);
  }
  const PagesCUserCouponList = /* @__PURE__ */ _export_sfc(_sfc_main$c, [["render", _sfc_render$b], ["__scopeId", "data-v-d1ada369"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/pagesC/user/coupon/list.vue"]]);
  const useSellerStore = /* @__PURE__ */ defineStore("seller", () => {
    const token = vue.ref(uni.getStorageSync("sellerToken") || "");
    const userInfo = vue.ref(null);
    const isLoggedIn = vue.computed(() => !!token.value);
    function setAuth(user, authToken) {
      token.value = authToken;
      userInfo.value = user;
      uni.setStorageSync("sellerToken", authToken);
      uni.setStorageSync("sellerInfo", JSON.stringify(user));
    }
    function initFromStorage() {
      const storedToken = uni.getStorageSync("sellerToken");
      const storedUser = uni.getStorageSync("sellerInfo");
      if (storedToken) {
        token.value = storedToken;
      }
      if (storedUser) {
        try {
          userInfo.value = JSON.parse(storedUser);
        } catch (e) {
          userInfo.value = null;
        }
      }
    }
    function logout() {
      token.value = "";
      userInfo.value = null;
      uni.removeStorageSync("sellerToken");
      uni.removeStorageSync("sellerInfo");
      uni.reLaunch({ url: "/pages/login/login" });
    }
    return {
      token,
      userInfo,
      isLoggedIn,
      setAuth,
      initFromStorage,
      logout
    };
  });
  function getShop() {
    return http.get("/seller/shop");
  }
  function updateShop(data) {
    return http.put("/seller/shop", data);
  }
  function updateShopStatus(status) {
    return http.put("/seller/shop/status", { status });
  }
  function getSellerProducts(params) {
    return http.get("/seller/product/list", params);
  }
  function saveProduct(data) {
    return http.post("/seller/product/save", data);
  }
  function deleteProduct(id) {
    return http.delete(`/seller/product/${id}`);
  }
  function updateProductStatus(id, status) {
    return http.put(`/seller/product/${id}/status`, { status });
  }
  function getSellerOrders(params) {
    return http.get("/seller/order/list", params);
  }
  function shipOrder(id) {
    return http.put(`/seller/order/${id}/ship`);
  }
  function cancelOrder(id) {
    return http.put(`/seller/order/${id}/cancel`);
  }
  function getSellerCoupons() {
    return http.get("/seller/promotion/coupon/list");
  }
  function saveCoupon(data) {
    return http.post("/seller/promotion/coupon/save", data);
  }
  function deleteCoupon(id) {
    return http.delete(`/seller/promotion/coupon/${id}`);
  }
  function updateCouponStatus(id, status) {
    return http.put(`/seller/promotion/coupon/${id}/status`, { status });
  }
  function getFinanceOverview() {
    return http.get("/seller/finance/overview");
  }
  function getFinanceTrend(days) {
    return http.get("/seller/finance/trend", { days });
  }
  function getFinanceOrders(params) {
    return http.get("/seller/finance/orders", params);
  }
  function getTopProducts() {
    return http.get("/seller/finance/top-products");
  }
  const _sfc_main$b = /* @__PURE__ */ vue.defineComponent({
    __name: "index",
    setup(__props, { expose: __expose }) {
      __expose();
      const sellerStore = useSellerStore();
      const todayOrders = vue.ref(0);
      const todayRevenue = vue.ref("0.00");
      const pendingOrders = vue.ref(0);
      onShow(() => {
        sellerStore.initFromStorage();
        loadOverview();
      });
      async function loadOverview() {
        if (!sellerStore.isLoggedIn)
          return;
        try {
          const data = await getFinanceOverview();
          todayOrders.value = data.todayOrders ?? 0;
          todayRevenue.value = (data.todayRevenue ?? 0).toFixed(2);
          pendingOrders.value = data.pendingOrders ?? 0;
        } catch (e) {
          formatAppLog("error", "at pagesD/seller/index.vue:110", "获取概览数据失败", e);
        }
      }
      function goPage(url) {
        uni.navigateTo({ url });
      }
      function handleLogout() {
        uni.showModal({
          title: "提示",
          content: "确定退出登录吗？",
          success: (res) => {
            if (res.confirm) {
              sellerStore.logout();
            }
          }
        });
      }
      const __returned__ = { sellerStore, todayOrders, todayRevenue, pendingOrders, loadOverview, goPage, handleLogout };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$a(_ctx, _cache, $props, $setup, $data, $options) {
    var _a2;
    return vue.openBlock(), vue.createElementBlock("view", { class: "seller-page" }, [
      vue.createElementVNode("view", { class: "seller-header" }, [
        vue.createElementVNode("view", { class: "header-top" }, [
          vue.createElementVNode("view", { class: "shop-info" }, [
            vue.createElementVNode("text", { class: "shop-icon" }, "🏪"),
            vue.createElementVNode("view", { class: "shop-text" }, [
              vue.createElementVNode(
                "text",
                { class: "shop-name" },
                vue.toDisplayString(((_a2 = $setup.sellerStore.userInfo) == null ? void 0 : _a2.nickname) || "商家中心"),
                1
                /* TEXT */
              ),
              vue.createElementVNode("text", { class: "shop-role" }, "卖家")
            ])
          ]),
          vue.createElementVNode("view", {
            class: "header-action",
            onClick: $setup.handleLogout
          }, [
            vue.createElementVNode("text", { class: "logout-icon" }, "⏻")
          ])
        ]),
        vue.createElementVNode("text", { class: "header-title" }, "商家中心")
      ]),
      vue.createElementVNode("view", { class: "stats-section" }, [
        vue.createElementVNode("view", { class: "stats-grid" }, [
          vue.createElementVNode("view", { class: "stat-card" }, [
            vue.createElementVNode(
              "text",
              { class: "stat-value" },
              vue.toDisplayString($setup.todayOrders),
              1
              /* TEXT */
            ),
            vue.createElementVNode("text", { class: "stat-label" }, "今日订单")
          ]),
          vue.createElementVNode("view", { class: "stat-card" }, [
            vue.createElementVNode(
              "text",
              { class: "stat-value" },
              "¥" + vue.toDisplayString($setup.todayRevenue),
              1
              /* TEXT */
            ),
            vue.createElementVNode("text", { class: "stat-label" }, "今日收入")
          ]),
          vue.createElementVNode("view", { class: "stat-card" }, [
            vue.createElementVNode(
              "text",
              { class: "stat-value" },
              vue.toDisplayString($setup.pendingOrders),
              1
              /* TEXT */
            ),
            vue.createElementVNode("text", { class: "stat-label" }, "待处理订单")
          ])
        ])
      ]),
      vue.createElementVNode("view", { class: "menu-section" }, [
        vue.createElementVNode("view", {
          class: "menu-item",
          onClick: _cache[0] || (_cache[0] = ($event) => $setup.goPage("/pagesD/seller/shop"))
        }, [
          vue.createElementVNode("text", { class: "menu-icon" }, "🏠"),
          vue.createElementVNode("text", { class: "menu-text" }, "店铺管理"),
          vue.createElementVNode("text", { class: "menu-desc" }, "管理店铺信息与状态"),
          vue.createElementVNode("text", { class: "menu-arrow" }, "›")
        ]),
        vue.createElementVNode("view", {
          class: "menu-item",
          onClick: _cache[1] || (_cache[1] = ($event) => $setup.goPage("/pagesD/seller/product-list"))
        }, [
          vue.createElementVNode("text", { class: "menu-icon" }, "📦"),
          vue.createElementVNode("text", { class: "menu-text" }, "商品管理"),
          vue.createElementVNode("text", { class: "menu-desc" }, "商品发布、编辑与上下架"),
          vue.createElementVNode("text", { class: "menu-arrow" }, "›")
        ]),
        vue.createElementVNode("view", {
          class: "menu-item",
          onClick: _cache[2] || (_cache[2] = ($event) => $setup.goPage("/pagesD/seller/orders"))
        }, [
          vue.createElementVNode("text", { class: "menu-icon" }, "📋"),
          vue.createElementVNode("text", { class: "menu-text" }, "订单管理"),
          vue.createElementVNode("text", { class: "menu-desc" }, "查看和处理订单"),
          vue.createElementVNode("text", { class: "menu-arrow" }, "›")
        ]),
        vue.createElementVNode("view", {
          class: "menu-item",
          onClick: _cache[3] || (_cache[3] = ($event) => $setup.goPage("/pagesD/seller/promotions"))
        }, [
          vue.createElementVNode("text", { class: "menu-icon" }, "🎯"),
          vue.createElementVNode("text", { class: "menu-text" }, "营销活动"),
          vue.createElementVNode("text", { class: "menu-desc" }, "优惠券与促销管理"),
          vue.createElementVNode("text", { class: "menu-arrow" }, "›")
        ]),
        vue.createElementVNode("view", {
          class: "menu-item",
          onClick: _cache[4] || (_cache[4] = ($event) => $setup.goPage("/pagesD/seller/finance"))
        }, [
          vue.createElementVNode("text", { class: "menu-icon" }, "💰"),
          vue.createElementVNode("text", { class: "menu-text" }, "财务中心"),
          vue.createElementVNode("text", { class: "menu-desc" }, "收入明细与财务报表"),
          vue.createElementVNode("text", { class: "menu-arrow" }, "›")
        ])
      ]),
      vue.createElementVNode("view", {
        class: "logout-section",
        onClick: $setup.handleLogout
      }, [
        vue.createElementVNode("text", { class: "logout-text" }, "退出登录")
      ])
    ]);
  }
  const PagesDSellerIndex = /* @__PURE__ */ _export_sfc(_sfc_main$b, [["render", _sfc_render$a], ["__scopeId", "data-v-24a47d6e"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/pagesD/seller/index.vue"]]);
  const _sfc_main$a = /* @__PURE__ */ vue.defineComponent({
    __name: "shop",
    setup(__props, { expose: __expose }) {
      __expose();
      const formData = vue.ref({
        shopName: "",
        description: "",
        phone: ""
      });
      const shopData = vue.ref(null);
      const shopStatus = vue.computed(() => {
        var _a2;
        return ((_a2 = shopData.value) == null ? void 0 : _a2.status) === 1;
      });
      const saving = vue.ref(false);
      onLoad(async () => {
        await loadShopInfo();
      });
      async function loadShopInfo() {
        try {
          const data = await getShop();
          shopData.value = data;
          formData.value.shopName = data.shopName || "";
          formData.value.description = data.description || "";
        } catch (e) {
          formatAppLog("error", "at pagesD/seller/shop.vue:116", "获取店铺信息失败", e);
          uni.showToast({ title: "加载失败", icon: "none" });
        }
      }
      async function handleStatusChange(e) {
        const newStatus = e.detail.value ? 1 : 0;
        try {
          await updateShopStatus(newStatus);
          if (shopData.value) {
            shopData.value.status = newStatus;
          }
          uni.showToast({
            title: newStatus === 1 ? "已开启营业" : "已关闭营业",
            icon: "success"
          });
        } catch (e2) {
          formatAppLog("error", "at pagesD/seller/shop.vue:135", "更新店铺状态失败", e2);
          uni.showToast({ title: "状态更新失败", icon: "none" });
        }
      }
      async function handleSave() {
        if (saving.value)
          return;
        if (!formData.value.shopName.trim()) {
          uni.showToast({ title: "请输入店铺名称", icon: "none" });
          return;
        }
        saving.value = true;
        try {
          await updateShop({
            shopName: formData.value.shopName.trim(),
            description: formData.value.description.trim(),
            phone: formData.value.phone.trim()
          });
          uni.showToast({ title: "保存成功", icon: "success" });
          await loadShopInfo();
        } catch (e) {
          formatAppLog("error", "at pagesD/seller/shop.vue:161", "保存店铺信息失败", e);
          uni.showToast({ title: "保存失败", icon: "none" });
        } finally {
          saving.value = false;
        }
      }
      const __returned__ = { formData, shopData, shopStatus, saving, loadShopInfo, handleStatusChange, handleSave, MyNavBar };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$9(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "shop-page" }, [
      vue.createVNode($setup["MyNavBar"], { title: "店铺管理" }),
      vue.createElementVNode("view", { class: "form-section" }, [
        vue.createElementVNode("view", { class: "section-title" }, [
          vue.createElementVNode("text", { class: "title-text" }, "基本信息")
        ]),
        vue.createElementVNode("view", { class: "form-item" }, [
          vue.createElementVNode("text", { class: "form-label" }, "店铺名称"),
          vue.withDirectives(vue.createElementVNode(
            "input",
            {
              class: "form-input",
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.formData.shopName = $event),
              placeholder: "请输入店铺名称",
              maxlength: 30
            },
            null,
            512
            /* NEED_PATCH */
          ), [
            [vue.vModelText, $setup.formData.shopName]
          ])
        ]),
        vue.createElementVNode("view", { class: "form-item" }, [
          vue.createElementVNode("text", { class: "form-label" }, "店铺描述"),
          vue.withDirectives(vue.createElementVNode(
            "textarea",
            {
              class: "form-textarea",
              "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.formData.description = $event),
              placeholder: "请输入店铺描述",
              maxlength: 200
            },
            null,
            512
            /* NEED_PATCH */
          ), [
            [vue.vModelText, $setup.formData.description]
          ])
        ]),
        vue.createElementVNode("view", { class: "form-item" }, [
          vue.createElementVNode("text", { class: "form-label" }, "联系电话"),
          vue.withDirectives(vue.createElementVNode(
            "input",
            {
              class: "form-input",
              "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.formData.phone = $event),
              type: "number",
              placeholder: "请输入联系电话",
              maxlength: 11
            },
            null,
            512
            /* NEED_PATCH */
          ), [
            [vue.vModelText, $setup.formData.phone]
          ])
        ])
      ]),
      vue.createElementVNode("view", { class: "form-section" }, [
        vue.createElementVNode("view", { class: "section-title" }, [
          vue.createElementVNode("text", { class: "title-text" }, "店铺状态")
        ]),
        vue.createElementVNode("view", { class: "status-item" }, [
          vue.createElementVNode("view", { class: "status-info" }, [
            vue.createElementVNode("text", { class: "status-label" }, "营业状态"),
            vue.createElementVNode(
              "text",
              { class: "status-desc" },
              vue.toDisplayString($setup.shopStatus ? "店铺营业中" : "店铺已关闭"),
              1
              /* TEXT */
            )
          ]),
          vue.createElementVNode("switch", {
            checked: $setup.shopStatus,
            color: "#E1251B",
            onChange: $setup.handleStatusChange
          }, null, 40, ["checked"])
        ])
      ]),
      vue.createElementVNode("view", { class: "save-section" }, [
        vue.createElementVNode(
          "view",
          {
            class: vue.normalizeClass(["save-btn", { disabled: $setup.saving }]),
            onClick: $setup.handleSave
          },
          [
            vue.createElementVNode(
              "text",
              { class: "save-text" },
              vue.toDisplayString($setup.saving ? "保存中..." : "保存"),
              1
              /* TEXT */
            )
          ],
          2
          /* CLASS */
        )
      ])
    ]);
  }
  const PagesDSellerShop = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["render", _sfc_render$9], ["__scopeId", "data-v-7156831a"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/pagesD/seller/shop.vue"]]);
  const _sfc_main$9 = /* @__PURE__ */ vue.defineComponent({
    __name: "product-list",
    setup(__props, { expose: __expose }) {
      __expose();
      const sellerStore = useSellerStore();
      const keyword = vue.ref("");
      const currentStatus = vue.ref(-1);
      const list = vue.ref([]);
      const loading = vue.ref(false);
      const page = vue.ref(1);
      const pageSize2 = vue.ref(10);
      const totalPages = vue.ref(1);
      const scrollHeight = vue.ref(600);
      const noMore = vue.computed(() => page.value >= totalPages.value);
      const statusTabs = [
        { label: "全部", value: -1 },
        { label: "已上架", value: 1 },
        { label: "已下架", value: 0 }
      ];
      onShow(() => {
        sellerStore.initFromStorage();
        const sysInfo = uni.getSystemInfoSync();
        scrollHeight.value = sysInfo.windowHeight - 300;
        page.value = 1;
        list.value = [];
        loadProducts();
      });
      onPullDownRefresh(async () => {
        try {
          page.value = 1;
          list.value = [];
          await loadProducts();
        } catch (e) {
          formatAppLog("error", "at pagesD/seller/product-list.vue:205", "刷新失败", e);
        } finally {
          uni.stopPullDownRefresh();
        }
      });
      async function loadProducts() {
        loading.value = true;
        try {
          const params = {
            page: page.value,
            size: pageSize2.value
          };
          if (keyword.value.trim()) {
            params.keyword = keyword.value.trim();
          }
          if (currentStatus.value >= 0) {
            params.status = currentStatus.value;
          }
          const res = await getSellerProducts(params);
          list.value = res.list || [];
          totalPages.value = res.totalPages || 1;
        } catch (e) {
          formatAppLog("error", "at pagesD/seller/product-list.vue:231", "获取商品列表失败", e);
          uni.showToast({ title: "加载失败", icon: "none" });
        } finally {
          loading.value = false;
        }
      }
      function loadMore() {
        if (loading.value || noMore.value)
          return;
        page.value++;
        loadMoreData();
      }
      async function loadMoreData() {
        loading.value = true;
        try {
          const params = {
            page: page.value,
            size: pageSize2.value
          };
          if (keyword.value.trim()) {
            params.keyword = keyword.value.trim();
          }
          if (currentStatus.value >= 0) {
            params.status = currentStatus.value;
          }
          const res = await getSellerProducts(params);
          list.value = [...list.value, ...res.list || []];
          totalPages.value = res.totalPages || 1;
        } catch (e) {
          formatAppLog("error", "at pagesD/seller/product-list.vue:263", "加载更多失败", e);
          page.value--;
        } finally {
          loading.value = false;
        }
      }
      function handleSearch() {
        page.value = 1;
        list.value = [];
        loadProducts();
      }
      function clearKeyword() {
        keyword.value = "";
        handleSearch();
      }
      function switchTab(status) {
        if (currentStatus.value === status)
          return;
        currentStatus.value = status;
        page.value = 1;
        list.value = [];
        loadProducts();
      }
      function goAdd() {
        uni.navigateTo({ url: "/pagesD/seller/product-edit" });
      }
      function goEdit(id) {
        uni.navigateTo({ url: `/pagesD/seller/product-edit?id=${id}` });
      }
      async function toggleStatus(item) {
        const newStatus = item.status === 1 ? 0 : 1;
        const actionText = newStatus === 1 ? "上架" : "下架";
        uni.showModal({
          title: "确认操作",
          content: `确定要${actionText}该商品吗？`,
          confirmColor: "#E1251B",
          success: async (res) => {
            if (!res.confirm)
              return;
            try {
              await updateProductStatus(item.id, newStatus);
              item.status = newStatus;
              uni.showToast({ title: `已${actionText}`, icon: "success" });
            } catch (e) {
              formatAppLog("error", "at pagesD/seller/product-list.vue:318", `${actionText}失败`, e);
              uni.showToast({ title: `${actionText}失败`, icon: "none" });
            }
          }
        });
      }
      function confirmDelete(item) {
        uni.showModal({
          title: "确认删除",
          content: `确定要删除「${item.name}」吗？此操作不可恢复。`,
          confirmColor: "#E1251B",
          success: async (res) => {
            if (!res.confirm)
              return;
            try {
              await deleteProduct(item.id);
              list.value = list.value.filter((p) => p.id !== item.id);
              uni.showToast({ title: "已删除", icon: "success" });
            } catch (e) {
              formatAppLog("error", "at pagesD/seller/product-list.vue:338", "删除失败", e);
              uni.showToast({ title: "删除失败", icon: "none" });
            }
          }
        });
      }
      const __returned__ = { sellerStore, keyword, currentStatus, list, loading, page, pageSize: pageSize2, totalPages, scrollHeight, noMore, statusTabs, loadProducts, loadMore, loadMoreData, handleSearch, clearKeyword, switchTab, goAdd, goEdit, toggleStatus, confirmDelete, MyNavBar, MyLoading, MyEmpty };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$8(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "product-list-page" }, [
      vue.createVNode($setup["MyNavBar"], {
        title: "商品管理",
        showBack: true
      }, {
        right: vue.withCtx(() => [
          vue.createElementVNode("view", {
            class: "nav-add",
            onClick: $setup.goAdd
          }, [
            vue.createElementVNode("text", { class: "nav-add-icon" }, "+")
          ])
        ]),
        _: 1
        /* STABLE */
      }),
      vue.createElementVNode("view", { class: "search-bar" }, [
        vue.createElementVNode("view", { class: "search-input-wrap" }, [
          vue.createElementVNode("text", { class: "search-icon" }, "🔍"),
          vue.withDirectives(vue.createElementVNode(
            "input",
            {
              class: "search-input",
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.keyword = $event),
              placeholder: "搜索商品名称",
              "placeholder-class": "search-placeholder",
              "confirm-type": "search",
              onConfirm: $setup.handleSearch
            },
            null,
            544
            /* NEED_HYDRATION, NEED_PATCH */
          ), [
            [vue.vModelText, $setup.keyword]
          ]),
          $setup.keyword ? (vue.openBlock(), vue.createElementBlock("text", {
            key: 0,
            class: "search-clear",
            onClick: $setup.clearKeyword
          }, "×")) : vue.createCommentVNode("v-if", true)
        ]),
        vue.createElementVNode("view", {
          class: "search-btn",
          onClick: $setup.handleSearch
        }, [
          vue.createElementVNode("text", { class: "search-btn-text" }, "搜索")
        ])
      ]),
      vue.createElementVNode("view", { class: "filter-tabs" }, [
        (vue.openBlock(), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($setup.statusTabs, (tab) => {
            return vue.createElementVNode("view", {
              key: tab.value,
              class: vue.normalizeClass(["filter-tab", { active: $setup.currentStatus === tab.value }]),
              onClick: ($event) => $setup.switchTab(tab.value)
            }, [
              vue.createElementVNode(
                "text",
                { class: "filter-tab-text" },
                vue.toDisplayString(tab.label),
                1
                /* TEXT */
              ),
              $setup.currentStatus === tab.value ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 0,
                class: "filter-tab-line"
              })) : vue.createCommentVNode("v-if", true)
            ], 10, ["onClick"]);
          }),
          64
          /* STABLE_FRAGMENT */
        ))
      ]),
      vue.createElementVNode(
        "scroll-view",
        {
          "scroll-y": "",
          class: "product-scroll",
          onScrolltolower: $setup.loadMore,
          style: vue.normalizeStyle({ height: $setup.scrollHeight + "px" })
        },
        [
          $setup.loading && $setup.list.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 0,
            class: "loading-wrap"
          }, [
            vue.createVNode($setup["MyLoading"], { text: "加载商品中..." })
          ])) : !$setup.loading && $setup.list.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 1,
            class: "empty-wrap"
          }, [
            vue.createVNode($setup["MyEmpty"], {
              text: "暂无商品数据",
              showAction: true,
              actionText: "去添加商品",
              onAction: $setup.goAdd
            })
          ])) : (vue.openBlock(), vue.createElementBlock("view", {
            key: 2,
            class: "product-list"
          }, [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($setup.list, (item) => {
                return vue.openBlock(), vue.createElementBlock("view", {
                  key: item.id,
                  class: "product-card"
                }, [
                  vue.createElementVNode("view", { class: "card-image-wrap" }, [
                    vue.createElementVNode("image", {
                      class: "card-image",
                      src: item.mainImage || "/static/images/empty.png",
                      mode: "aspectFill"
                    }, null, 8, ["src"]),
                    vue.createElementVNode(
                      "view",
                      {
                        class: vue.normalizeClass(["card-status-tag", item.status === 1 ? "on" : "off"])
                      },
                      [
                        vue.createElementVNode(
                          "text",
                          { class: "status-tag-text" },
                          vue.toDisplayString(item.status === 1 ? "上架" : "下架"),
                          1
                          /* TEXT */
                        )
                      ],
                      2
                      /* CLASS */
                    )
                  ]),
                  vue.createElementVNode("view", { class: "card-info" }, [
                    vue.createElementVNode(
                      "text",
                      { class: "card-name" },
                      vue.toDisplayString(item.name),
                      1
                      /* TEXT */
                    ),
                    vue.createElementVNode("view", { class: "card-price-row" }, [
                      vue.createElementVNode(
                        "text",
                        { class: "card-price" },
                        "¥" + vue.toDisplayString((item.minPrice || item.price || 0).toFixed(2)),
                        1
                        /* TEXT */
                      ),
                      item.originalPrice ? (vue.openBlock(), vue.createElementBlock(
                        "text",
                        {
                          key: 0,
                          class: "card-original-price"
                        },
                        " ¥" + vue.toDisplayString(item.originalPrice.toFixed(2)),
                        1
                        /* TEXT */
                      )) : vue.createCommentVNode("v-if", true)
                    ]),
                    vue.createElementVNode("view", { class: "card-meta" }, [
                      vue.createElementVNode(
                        "text",
                        { class: "card-stock" },
                        "库存: " + vue.toDisplayString(item.totalStock ?? "—"),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode(
                        "text",
                        { class: "card-sales" },
                        "销量: " + vue.toDisplayString(item.sales ?? 0),
                        1
                        /* TEXT */
                      )
                    ])
                  ]),
                  vue.createElementVNode("view", { class: "card-actions" }, [
                    vue.createElementVNode("view", {
                      class: "action-btn",
                      onClick: ($event) => $setup.goEdit(item.id)
                    }, [
                      vue.createElementVNode("text", { class: "action-icon" }, "✏️"),
                      vue.createElementVNode("text", { class: "action-text" }, "编辑")
                    ], 8, ["onClick"]),
                    vue.createElementVNode("view", {
                      class: "action-btn",
                      onClick: ($event) => $setup.toggleStatus(item)
                    }, [
                      vue.createElementVNode(
                        "text",
                        { class: "action-icon" },
                        vue.toDisplayString(item.status === 1 ? "⬇️" : "⬆️"),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode(
                        "text",
                        { class: "action-text" },
                        vue.toDisplayString(item.status === 1 ? "下架" : "上架"),
                        1
                        /* TEXT */
                      )
                    ], 8, ["onClick"]),
                    vue.createElementVNode("view", {
                      class: "action-btn danger",
                      onClick: ($event) => $setup.confirmDelete(item)
                    }, [
                      vue.createElementVNode("text", { class: "action-icon" }, "🗑️"),
                      vue.createElementVNode("text", { class: "action-text" }, "删除")
                    ], 8, ["onClick"])
                  ])
                ]);
              }),
              128
              /* KEYED_FRAGMENT */
            )),
            vue.createElementVNode("view", { class: "load-more" }, [
              $setup.loading ? (vue.openBlock(), vue.createBlock($setup["MyLoading"], {
                key: 0,
                text: "加载更多..."
              })) : $setup.noMore ? (vue.openBlock(), vue.createElementBlock("text", {
                key: 1,
                class: "no-more-text"
              }, "— 没有更多了 —")) : vue.createCommentVNode("v-if", true)
            ])
          ]))
        ],
        36
        /* STYLE, NEED_HYDRATION */
      ),
      vue.createElementVNode("view", {
        class: "fab",
        onClick: $setup.goAdd
      }, [
        vue.createElementVNode("text", { class: "fab-icon" }, "+")
      ])
    ]);
  }
  const PagesDSellerProductList = /* @__PURE__ */ _export_sfc(_sfc_main$9, [["render", _sfc_render$8], ["__scopeId", "data-v-e17881a6"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/pagesD/seller/product-list.vue"]]);
  const _sfc_main$8 = /* @__PURE__ */ vue.defineComponent({
    __name: "product-edit",
    setup(__props, { expose: __expose }) {
      __expose();
      const isEdit = vue.ref(false);
      const productId = vue.ref(0);
      const pageLoading = vue.ref(false);
      const saving = vue.ref(false);
      const form = vue.ref({
        name: "",
        description: "",
        price: "",
        originalPrice: "",
        stock: "",
        categoryId: null,
        mainImage: "",
        images: []
      });
      const skuList = vue.ref([]);
      const categoryOptions = vue.ref([]);
      const flatCategories = vue.ref([]);
      const showCategoryPicker = vue.ref(false);
      const selectedCategoryName = vue.computed(() => {
        if (!form.value.categoryId)
          return "";
        const cat = flatCategories.value.find((c) => c.id === form.value.categoryId);
        return (cat == null ? void 0 : cat.name) || "";
      });
      const categoryNames = vue.computed(() => flatCategories.value.map((c) => c.name));
      const categoryIndex = vue.computed(() => {
        const idx = flatCategories.value.findIndex((c) => c.id === form.value.categoryId);
        return idx >= 0 ? idx : 0;
      });
      vue.onMounted(() => {
        var _a2;
        const pages = getCurrentPages();
        const currentPage = pages[pages.length - 1];
        const options = ((_a2 = currentPage.$page) == null ? void 0 : _a2.options) || currentPage.options || {};
        if (options.id) {
          isEdit.value = true;
          productId.value = Number(options.id);
          loadProductData();
        }
        loadCategories();
      });
      async function loadProductData() {
        pageLoading.value = true;
        try {
          const data = await getProductDetail(productId.value);
          const product = data.product;
          form.value = {
            name: product.name || "",
            description: product.description || "",
            price: product.price != null ? String(product.price) : "",
            originalPrice: product.originalPrice != null ? String(product.originalPrice) : "",
            stock: product.totalStock != null ? String(product.totalStock) : "",
            categoryId: product.categoryId || null,
            mainImage: product.mainImage || "",
            images: product.images || []
          };
          if (data.skus && data.skus.length > 0) {
            skuList.value = data.skus.map((sku) => ({
              id: sku.id,
              spec: sku.spec || "",
              skuCode: sku.skuCode || "",
              price: sku.price,
              originalPrice: sku.originalPrice,
              stock: sku.stock,
              image: sku.image || ""
            }));
          }
        } catch (e) {
          formatAppLog("error", "at pagesD/seller/product-edit.vue:416", "获取商品数据失败", e);
          uni.showToast({ title: "加载失败", icon: "none" });
        } finally {
          pageLoading.value = false;
        }
      }
      async function loadCategories() {
        try {
          const tree = await getCategoryTree();
          categoryOptions.value = tree || [];
          flatCategories.value = flattenTree(tree || []);
        } catch (e) {
          formatAppLog("error", "at pagesD/seller/product-edit.vue:431", "获取分类失败", e);
        }
      }
      function flattenTree(tree, depth = 0) {
        const result = [];
        for (const node of tree) {
          const prefix = "　".repeat(depth);
          result.push({ ...node, name: prefix + node.name });
          if (node.children && node.children.length > 0) {
            result.push(...flattenTree(node.children, depth + 1));
          }
        }
        return result;
      }
      function selectCategory(cat) {
        form.value.categoryId = cat.id;
        showCategoryPicker.value = false;
      }
      function onCategoryChange(e) {
        var _a2;
        const idx = e.detail.value;
        form.value.categoryId = ((_a2 = flatCategories.value[idx]) == null ? void 0 : _a2.id) || null;
      }
      function chooseMainImage() {
        uni.chooseImage({
          count: 1,
          sizeType: ["compressed"],
          sourceType: ["album", "camera"],
          success: (res) => {
            form.value.mainImage = res.tempFilePaths[0];
          }
        });
      }
      function removeMainImage() {
        form.value.mainImage = "";
      }
      function chooseDetailImages() {
        const remaining = 9 - form.value.images.length;
        if (remaining <= 0)
          return;
        uni.chooseImage({
          count: remaining,
          sizeType: ["compressed"],
          sourceType: ["album", "camera"],
          success: (res) => {
            form.value.images = [...form.value.images, ...res.tempFilePaths];
          }
        });
      }
      function removeDetailImage(index2) {
        form.value.images.splice(index2, 1);
      }
      function chooseSkuImage(index2) {
        uni.chooseImage({
          count: 1,
          sizeType: ["compressed"],
          sourceType: ["album", "camera"],
          success: (res) => {
            skuList.value[index2].image = res.tempFilePaths[0];
          }
        });
      }
      function addSku() {
        skuList.value.push({
          spec: "",
          skuCode: "",
          price: 0,
          originalPrice: void 0,
          stock: 0,
          image: ""
        });
      }
      function removeSku(index2) {
        uni.showModal({
          title: "确认",
          content: "确定删除该规格吗？",
          confirmColor: "#E1251B",
          success: (res) => {
            if (res.confirm) {
              skuList.value.splice(index2, 1);
            }
          }
        });
      }
      function validate() {
        if (!form.value.name.trim()) {
          uni.showToast({ title: "请输入商品名称", icon: "none" });
          return false;
        }
        if (!form.value.price || Number(form.value.price) <= 0) {
          uni.showToast({ title: "请输入正确的售价", icon: "none" });
          return false;
        }
        if (!form.value.stock || Number(form.value.stock) < 0) {
          uni.showToast({ title: "请输入正确的库存", icon: "none" });
          return false;
        }
        if (!form.value.mainImage) {
          uni.showToast({ title: "请上传商品主图", icon: "none" });
          return false;
        }
        return true;
      }
      async function handleSave() {
        if (saving.value)
          return;
        if (!validate())
          return;
        saving.value = true;
        try {
          const payload = {
            name: form.value.name.trim(),
            description: form.value.description.trim(),
            price: Number(form.value.price),
            originalPrice: form.value.originalPrice ? Number(form.value.originalPrice) : void 0,
            totalStock: Number(form.value.stock),
            categoryId: form.value.categoryId || void 0,
            mainImage: form.value.mainImage,
            images: form.value.images.length > 0 ? form.value.images : void 0,
            skus: skuList.value.length > 0 ? skuList.value.map((sku) => ({
              id: sku.id || 0,
              productId: productId.value,
              spec: sku.spec || "",
              skuCode: sku.skuCode || "",
              price: Number(sku.price) || 0,
              originalPrice: sku.originalPrice ? Number(sku.originalPrice) : void 0,
              stock: Number(sku.stock) || 0,
              image: sku.image || ""
            })) : void 0
          };
          if (isEdit.value) {
            payload.id = productId.value;
          }
          await saveProduct(payload);
          uni.showToast({ title: isEdit.value ? "修改成功" : "发布成功", icon: "success" });
          setTimeout(() => {
            uni.navigateBack({ delta: 1 });
          }, 1500);
        } catch (e) {
          formatAppLog("error", "at pagesD/seller/product-edit.vue:600", "保存商品失败", e);
          uni.showToast({ title: "保存失败，请重试", icon: "none" });
        } finally {
          saving.value = false;
        }
      }
      const __returned__ = { isEdit, productId, pageLoading, saving, form, skuList, categoryOptions, flatCategories, showCategoryPicker, selectedCategoryName, categoryNames, categoryIndex, loadProductData, loadCategories, flattenTree, selectCategory, onCategoryChange, chooseMainImage, removeMainImage, chooseDetailImages, removeDetailImage, chooseSkuImage, addSku, removeSku, validate, handleSave, MyNavBar, MyLoading };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$7(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "product-edit-page" }, [
      vue.createVNode($setup["MyNavBar"], {
        title: $setup.isEdit ? "编辑商品" : "发布商品",
        showBack: true
      }, null, 8, ["title"]),
      $setup.pageLoading ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "loading-wrap"
      }, [
        vue.createVNode($setup["MyLoading"], { text: "加载商品数据..." })
      ])) : (vue.openBlock(), vue.createElementBlock("view", {
        key: 1,
        class: "form-content"
      }, [
        vue.createElementVNode("view", { class: "form-section" }, [
          vue.createElementVNode("view", { class: "section-title" }, [
            vue.createElementVNode("text", { class: "section-title-text" }, "基本信息")
          ]),
          vue.createElementVNode("view", { class: "form-item" }, [
            vue.createElementVNode("text", { class: "form-label" }, "商品名称"),
            vue.withDirectives(vue.createElementVNode(
              "input",
              {
                class: "form-input",
                "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.form.name = $event),
                placeholder: "请输入商品名称",
                "placeholder-class": "form-placeholder",
                maxlength: "60"
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [vue.vModelText, $setup.form.name]
            ]),
            vue.createElementVNode(
              "text",
              { class: "form-counter" },
              vue.toDisplayString(($setup.form.name || "").length) + "/60",
              1
              /* TEXT */
            )
          ]),
          vue.createElementVNode("view", { class: "form-item column" }, [
            vue.createElementVNode("text", { class: "form-label" }, "商品描述"),
            vue.withDirectives(vue.createElementVNode(
              "textarea",
              {
                class: "form-textarea",
                "onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => $setup.form.description = $event),
                placeholder: "请输入商品描述信息",
                "placeholder-class": "form-placeholder",
                maxlength: "500",
                "auto-height": false
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [vue.vModelText, $setup.form.description]
            ]),
            vue.createElementVNode(
              "text",
              { class: "form-counter" },
              vue.toDisplayString(($setup.form.description || "").length) + "/500",
              1
              /* TEXT */
            )
          ])
        ]),
        vue.createElementVNode("view", { class: "form-section" }, [
          vue.createElementVNode("view", { class: "section-title" }, [
            vue.createElementVNode("text", { class: "section-title-text" }, "价格与库存")
          ]),
          vue.createElementVNode("view", { class: "form-row" }, [
            vue.createElementVNode("view", { class: "form-item half" }, [
              vue.createElementVNode("text", { class: "form-label" }, "售价（元）"),
              vue.createElementVNode("view", { class: "price-input-wrap" }, [
                vue.createElementVNode("text", { class: "price-symbol" }, "¥"),
                vue.withDirectives(vue.createElementVNode(
                  "input",
                  {
                    class: "form-input price-input",
                    "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.form.price = $event),
                    type: "digit",
                    placeholder: "0.00",
                    "placeholder-class": "form-placeholder"
                  },
                  null,
                  512
                  /* NEED_PATCH */
                ), [
                  [vue.vModelText, $setup.form.price]
                ])
              ])
            ]),
            vue.createElementVNode("view", { class: "form-item half" }, [
              vue.createElementVNode("text", { class: "form-label" }, "原价（元）"),
              vue.createElementVNode("view", { class: "price-input-wrap" }, [
                vue.createElementVNode("text", { class: "price-symbol" }, "¥"),
                vue.withDirectives(vue.createElementVNode(
                  "input",
                  {
                    class: "form-input price-input",
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => $setup.form.originalPrice = $event),
                    type: "digit",
                    placeholder: "0.00",
                    "placeholder-class": "form-placeholder"
                  },
                  null,
                  512
                  /* NEED_PATCH */
                ), [
                  [vue.vModelText, $setup.form.originalPrice]
                ])
              ])
            ])
          ]),
          vue.createElementVNode("view", { class: "form-item" }, [
            vue.createElementVNode("text", { class: "form-label" }, "库存数量"),
            vue.withDirectives(vue.createElementVNode(
              "input",
              {
                class: "form-input",
                "onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => $setup.form.stock = $event),
                type: "number",
                placeholder: "请输入库存数量",
                "placeholder-class": "form-placeholder"
              },
              null,
              512
              /* NEED_PATCH */
            ), [
              [vue.vModelText, $setup.form.stock]
            ])
          ])
        ]),
        vue.createElementVNode("view", { class: "form-section" }, [
          vue.createElementVNode("view", { class: "section-title" }, [
            vue.createElementVNode("text", { class: "section-title-text" }, "商品分类")
          ]),
          vue.createElementVNode("view", {
            class: "form-item",
            onClick: _cache[5] || (_cache[5] = ($event) => $setup.showCategoryPicker = true)
          }, [
            vue.createElementVNode("text", { class: "form-label" }, "选择分类"),
            vue.createElementVNode("view", { class: "picker-display" }, [
              vue.createElementVNode(
                "text",
                {
                  class: vue.normalizeClass(["picker-text", { placeholder: !$setup.selectedCategoryName }])
                },
                vue.toDisplayString($setup.selectedCategoryName || "请选择商品分类"),
                3
                /* TEXT, CLASS */
              ),
              vue.createElementVNode("text", { class: "picker-arrow" }, "›")
            ])
          ])
        ]),
        vue.createElementVNode("view", { class: "form-section" }, [
          vue.createElementVNode("view", { class: "section-title" }, [
            vue.createElementVNode("text", { class: "section-title-text" }, "商品图片")
          ]),
          vue.createElementVNode("view", { class: "form-item column" }, [
            vue.createElementVNode("text", { class: "form-label" }, "主图（必填）"),
            vue.createElementVNode("view", { class: "image-grid" }, [
              $setup.form.mainImage ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 0,
                class: "image-item main"
              }, [
                vue.createElementVNode("image", {
                  class: "upload-image",
                  src: $setup.form.mainImage,
                  mode: "aspectFill"
                }, null, 8, ["src"]),
                vue.createElementVNode("view", {
                  class: "image-remove",
                  onClick: $setup.removeMainImage
                }, [
                  vue.createElementVNode("text", { class: "remove-icon" }, "×")
                ])
              ])) : (vue.openBlock(), vue.createElementBlock("view", {
                key: 1,
                class: "image-item add",
                onClick: $setup.chooseMainImage
              }, [
                vue.createElementVNode("text", { class: "add-icon" }, "+"),
                vue.createElementVNode("text", { class: "add-text" }, "上传主图")
              ]))
            ])
          ]),
          vue.createElementVNode("view", { class: "form-item column" }, [
            vue.createElementVNode("text", { class: "form-label" }, "详情图片（可多选）"),
            vue.createElementVNode("view", { class: "image-grid" }, [
              (vue.openBlock(true), vue.createElementBlock(
                vue.Fragment,
                null,
                vue.renderList($setup.form.images, (img, idx) => {
                  return vue.openBlock(), vue.createElementBlock("view", {
                    key: idx,
                    class: "image-item"
                  }, [
                    vue.createElementVNode("image", {
                      class: "upload-image",
                      src: img,
                      mode: "aspectFill"
                    }, null, 8, ["src"]),
                    vue.createElementVNode("view", {
                      class: "image-remove",
                      onClick: ($event) => $setup.removeDetailImage(idx)
                    }, [
                      vue.createElementVNode("text", { class: "remove-icon" }, "×")
                    ], 8, ["onClick"])
                  ]);
                }),
                128
                /* KEYED_FRAGMENT */
              )),
              $setup.form.images.length < 9 ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 0,
                class: "image-item add",
                onClick: $setup.chooseDetailImages
              }, [
                vue.createElementVNode("text", { class: "add-icon" }, "+"),
                vue.createElementVNode(
                  "text",
                  { class: "add-text" },
                  vue.toDisplayString($setup.form.images.length) + "/9",
                  1
                  /* TEXT */
                )
              ])) : vue.createCommentVNode("v-if", true)
            ])
          ])
        ]),
        vue.createElementVNode("view", { class: "form-section" }, [
          vue.createElementVNode("view", { class: "section-title" }, [
            vue.createElementVNode("text", { class: "section-title-text" }, "SKU 规格"),
            vue.createElementVNode("view", {
              class: "section-action",
              onClick: $setup.addSku
            }, [
              vue.createElementVNode("text", { class: "section-action-text" }, "+ 添加规格")
            ])
          ]),
          $setup.skuList.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 0,
            class: "sku-empty"
          }, [
            vue.createElementVNode("text", { class: "sku-empty-text" }, '暂无规格，点击上方"添加规格"')
          ])) : vue.createCommentVNode("v-if", true),
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($setup.skuList, (sku, idx) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                key: idx,
                class: "sku-card"
              }, [
                vue.createElementVNode("view", { class: "sku-card-header" }, [
                  vue.createElementVNode(
                    "text",
                    { class: "sku-card-title" },
                    "规格 " + vue.toDisplayString(idx + 1),
                    1
                    /* TEXT */
                  ),
                  vue.createElementVNode("view", {
                    class: "sku-card-remove",
                    onClick: ($event) => $setup.removeSku(idx)
                  }, [
                    vue.createElementVNode("text", { class: "sku-remove-text" }, "删除")
                  ], 8, ["onClick"])
                ]),
                vue.createElementVNode("view", { class: "sku-form-row" }, [
                  vue.createElementVNode("view", { class: "sku-field" }, [
                    vue.createElementVNode("text", { class: "sku-field-label" }, "规格名称"),
                    vue.withDirectives(vue.createElementVNode("input", {
                      class: "sku-input",
                      "onUpdate:modelValue": ($event) => sku.spec = $event,
                      placeholder: "如：红色 / XL",
                      "placeholder-class": "form-placeholder"
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [vue.vModelText, sku.spec]
                    ])
                  ]),
                  vue.createElementVNode("view", { class: "sku-field" }, [
                    vue.createElementVNode("text", { class: "sku-field-label" }, "SKU 编码"),
                    vue.withDirectives(vue.createElementVNode("input", {
                      class: "sku-input",
                      "onUpdate:modelValue": ($event) => sku.skuCode = $event,
                      placeholder: "可选",
                      "placeholder-class": "form-placeholder"
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [vue.vModelText, sku.skuCode]
                    ])
                  ])
                ]),
                vue.createElementVNode("view", { class: "sku-form-row" }, [
                  vue.createElementVNode("view", { class: "sku-field" }, [
                    vue.createElementVNode("text", { class: "sku-field-label" }, "价格（元）"),
                    vue.withDirectives(vue.createElementVNode("input", {
                      class: "sku-input",
                      "onUpdate:modelValue": ($event) => sku.price = $event,
                      type: "digit",
                      placeholder: "0.00",
                      "placeholder-class": "form-placeholder"
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [vue.vModelText, sku.price]
                    ])
                  ]),
                  vue.createElementVNode("view", { class: "sku-field" }, [
                    vue.createElementVNode("text", { class: "sku-field-label" }, "库存"),
                    vue.withDirectives(vue.createElementVNode("input", {
                      class: "sku-input",
                      "onUpdate:modelValue": ($event) => sku.stock = $event,
                      type: "number",
                      placeholder: "0",
                      "placeholder-class": "form-placeholder"
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [vue.vModelText, sku.stock]
                    ])
                  ])
                ]),
                vue.createElementVNode("view", { class: "sku-form-row" }, [
                  vue.createElementVNode("view", { class: "sku-field" }, [
                    vue.createElementVNode("text", { class: "sku-field-label" }, "原价（元）"),
                    vue.withDirectives(vue.createElementVNode("input", {
                      class: "sku-input",
                      "onUpdate:modelValue": ($event) => sku.originalPrice = $event,
                      type: "digit",
                      placeholder: "可选",
                      "placeholder-class": "form-placeholder"
                    }, null, 8, ["onUpdate:modelValue"]), [
                      [vue.vModelText, sku.originalPrice]
                    ])
                  ]),
                  vue.createElementVNode("view", { class: "sku-field" }, [
                    vue.createElementVNode("text", { class: "sku-field-label" }, "SKU 图片"),
                    vue.createElementVNode("view", {
                      class: "sku-image-upload",
                      onClick: ($event) => $setup.chooseSkuImage(idx)
                    }, [
                      sku.image ? (vue.openBlock(), vue.createElementBlock("image", {
                        key: 0,
                        class: "sku-thumb",
                        src: sku.image,
                        mode: "aspectFill"
                      }, null, 8, ["src"])) : (vue.openBlock(), vue.createElementBlock("text", {
                        key: 1,
                        class: "sku-image-add"
                      }, "+"))
                    ], 8, ["onClick"])
                  ])
                ])
              ]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ]),
        vue.createElementVNode("view", { class: "bottom-placeholder" })
      ])),
      !$setup.pageLoading ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 2,
        class: "bottom-bar"
      }, [
        vue.createElementVNode(
          "view",
          {
            class: vue.normalizeClass(["save-btn", { disabled: $setup.saving }]),
            onClick: $setup.handleSave
          },
          [
            $setup.saving ? (vue.openBlock(), vue.createBlock($setup["MyLoading"], {
              key: 0,
              text: ""
            })) : vue.createCommentVNode("v-if", true),
            vue.createElementVNode(
              "text",
              { class: "save-btn-text" },
              vue.toDisplayString($setup.saving ? "保存中..." : $setup.isEdit ? "保存修改" : "发布商品"),
              1
              /* TEXT */
            )
          ],
          2
          /* CLASS */
        )
      ])) : vue.createCommentVNode("v-if", true),
      $setup.categoryOptions.length > 0 ? (vue.openBlock(), vue.createElementBlock("picker", {
        key: 3,
        value: $setup.categoryIndex,
        range: $setup.categoryNames,
        onChange: $setup.onCategoryChange,
        hidden: true,
        ref: "categoryPickerRef"
      }, null, 40, ["value", "range"])) : vue.createCommentVNode("v-if", true),
      $setup.showCategoryPicker ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 4,
        class: "category-mask",
        onClick: _cache[8] || (_cache[8] = ($event) => $setup.showCategoryPicker = false)
      }, [
        vue.createElementVNode("view", {
          class: "category-popup",
          onClick: _cache[7] || (_cache[7] = vue.withModifiers(() => {
          }, ["stop"]))
        }, [
          vue.createElementVNode("view", { class: "category-header" }, [
            vue.createElementVNode("text", { class: "category-header-title" }, "选择分类"),
            vue.createElementVNode("view", {
              class: "category-close",
              onClick: _cache[6] || (_cache[6] = ($event) => $setup.showCategoryPicker = false)
            }, [
              vue.createElementVNode("text", { class: "close-icon" }, "×")
            ])
          ]),
          vue.createElementVNode("scroll-view", {
            "scroll-y": "",
            class: "category-list"
          }, [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($setup.flatCategories, (cat, idx) => {
                return vue.openBlock(), vue.createElementBlock("view", {
                  key: cat.id,
                  class: vue.normalizeClass(["category-option", { active: $setup.form.categoryId === cat.id }]),
                  onClick: ($event) => $setup.selectCategory(cat)
                }, [
                  vue.createElementVNode(
                    "text",
                    { class: "category-option-text" },
                    vue.toDisplayString(cat.name),
                    1
                    /* TEXT */
                  ),
                  $setup.form.categoryId === cat.id ? (vue.openBlock(), vue.createElementBlock("text", {
                    key: 0,
                    class: "category-check"
                  }, "✓")) : vue.createCommentVNode("v-if", true)
                ], 10, ["onClick"]);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ])
        ])
      ])) : vue.createCommentVNode("v-if", true)
    ]);
  }
  const PagesDSellerProductEdit = /* @__PURE__ */ _export_sfc(_sfc_main$8, [["render", _sfc_render$7], ["__scopeId", "data-v-3b7f0be9"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/pagesD/seller/product-edit.vue"]]);
  const pageSize = 10;
  const _sfc_main$7 = /* @__PURE__ */ vue.defineComponent({
    __name: "orders",
    setup(__props, { expose: __expose }) {
      __expose();
      const tabs = [
        { label: "全部", value: "all" },
        { label: "待发货", value: "pending_ship" },
        { label: "已发货", value: "pending_receipt" },
        { label: "已完成", value: "completed" },
        { label: "已取消", value: "cancelled" }
      ];
      const currentTab = vue.ref("all");
      const orderList = vue.ref([]);
      const loading = vue.ref(false);
      const noMore = vue.ref(false);
      const currentPage = vue.ref(1);
      async function fetchOrders(reset = false) {
        if (loading.value)
          return;
        if (reset) {
          currentPage.value = 1;
          orderList.value = [];
          noMore.value = false;
        }
        loading.value = true;
        try {
          const params = {
            page: currentPage.value,
            size: pageSize
          };
          if (currentTab.value !== "all") {
            params.status = currentTab.value;
          }
          const res = await getSellerOrders(params);
          const list = (res == null ? void 0 : res.list) ?? [];
          if (reset) {
            orderList.value = list;
          } else {
            orderList.value = [...orderList.value, ...list];
          }
          if (list.length < pageSize || orderList.value.length >= ((res == null ? void 0 : res.total) ?? 0)) {
            noMore.value = true;
          }
        } catch (e) {
          formatAppLog("error", "at pagesD/seller/orders.vue:147", "获取订单列表失败", e);
          uni.showToast({ title: "加载失败", icon: "none" });
        } finally {
          loading.value = false;
        }
      }
      function switchTab(value) {
        if (currentTab.value === value)
          return;
        currentTab.value = value;
        fetchOrders(true);
      }
      function loadMore() {
        if (noMore.value || loading.value)
          return;
        currentPage.value++;
        fetchOrders();
      }
      async function handleShip(order) {
        const confirmed = await new Promise((resolve) => {
          uni.showModal({
            title: "确认发货",
            content: `确定对订单 ${order.orderNo} 进行发货操作？`,
            confirmColor: "#E1251B",
            success: (res) => resolve(res.confirm)
          });
        });
        if (!confirmed)
          return;
        try {
          await shipOrder(order.id);
          uni.showToast({ title: "发货成功", icon: "success" });
          fetchOrders(true);
        } catch (e) {
          formatAppLog("error", "at pagesD/seller/orders.vue:185", "发货失败", e);
          uni.showToast({ title: "发货失败，请重试", icon: "none" });
        }
      }
      async function handleCancel(order) {
        const confirmed = await new Promise((resolve) => {
          uni.showModal({
            title: "取消订单",
            content: `确定取消订单 ${order.orderNo}？取消后不可恢复。`,
            confirmColor: "#E1251B",
            success: (res) => resolve(res.confirm)
          });
        });
        if (!confirmed)
          return;
        try {
          await cancelOrder(order.id);
          uni.showToast({ title: "已取消", icon: "success" });
          fetchOrders(true);
        } catch (e) {
          formatAppLog("error", "at pagesD/seller/orders.vue:207", "取消订单失败", e);
          uni.showToast({ title: "取消失败，请重试", icon: "none" });
        }
      }
      vue.onMounted(() => {
        fetchOrders(true);
      });
      onPullDownRefresh(async () => {
        try {
          await fetchOrders(true);
        } catch (e) {
          formatAppLog("error", "at pagesD/seller/orders.vue:222", "刷新失败", e);
        } finally {
          uni.stopPullDownRefresh();
        }
      });
      const __returned__ = { tabs, currentTab, orderList, loading, noMore, currentPage, pageSize, fetchOrders, switchTab, loadMore, handleShip, handleCancel, MyNavBar, MyLoading, MyEmpty, OrderCard };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$6(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "seller-orders-page" }, [
      vue.createVNode($setup["MyNavBar"], { title: "订单管理" }),
      vue.createElementVNode("view", { class: "tab-bar" }, [
        (vue.openBlock(), vue.createElementBlock(
          vue.Fragment,
          null,
          vue.renderList($setup.tabs, (tab) => {
            return vue.createElementVNode("view", {
              key: tab.value,
              class: vue.normalizeClass(["tab-item", { active: $setup.currentTab === tab.value }]),
              onClick: ($event) => $setup.switchTab(tab.value)
            }, [
              vue.createElementVNode(
                "text",
                { class: "tab-label" },
                vue.toDisplayString(tab.label),
                1
                /* TEXT */
              ),
              $setup.currentTab === tab.value ? (vue.openBlock(), vue.createElementBlock("view", {
                key: 0,
                class: "tab-indicator"
              })) : vue.createCommentVNode("v-if", true)
            ], 10, ["onClick"]);
          }),
          64
          /* STABLE_FRAGMENT */
        ))
      ]),
      vue.createElementVNode(
        "scroll-view",
        {
          "scroll-y": "",
          class: "order-scroll",
          onScrolltolower: $setup.loadMore
        },
        [
          $setup.loading && $setup.orderList.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 0,
            class: "state-box"
          }, [
            vue.createVNode($setup["MyLoading"], { text: "加载订单中..." })
          ])) : $setup.orderList.length === 0 && !$setup.loading ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 1,
            class: "state-box"
          }, [
            vue.createVNode($setup["MyEmpty"], { text: "暂无相关订单" })
          ])) : (vue.openBlock(), vue.createElementBlock("view", {
            key: 2,
            class: "order-list"
          }, [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($setup.orderList, (order) => {
                return vue.openBlock(), vue.createElementBlock("view", {
                  key: order.id,
                  class: "order-wrapper"
                }, [
                  vue.createVNode($setup["OrderCard"], { order }, null, 8, ["order"]),
                  vue.createElementVNode("view", { class: "seller-actions" }, [
                    vue.createElementVNode("view", { class: "buyer-info" }, [
                      vue.createElementVNode("text", { class: "buyer-label" }, "买家："),
                      vue.createElementVNode(
                        "text",
                        { class: "buyer-name" },
                        vue.toDisplayString(order.consignee || "未知"),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode(
                        "text",
                        { class: "buyer-phone" },
                        vue.toDisplayString(order.phone || ""),
                        1
                        /* TEXT */
                      )
                    ]),
                    vue.createElementVNode("view", { class: "action-btns" }, [
                      order.status === "pending_payment" ? (vue.openBlock(), vue.createElementBlock("view", {
                        key: 0,
                        class: "action-btn cancel-btn",
                        onClick: vue.withModifiers(($event) => $setup.handleCancel(order), ["stop"])
                      }, [
                        vue.createElementVNode("text", null, "取消订单")
                      ], 8, ["onClick"])) : vue.createCommentVNode("v-if", true),
                      order.status === "pending_ship" ? (vue.openBlock(), vue.createElementBlock("view", {
                        key: 1,
                        class: "action-btn ship-btn",
                        onClick: vue.withModifiers(($event) => $setup.handleShip(order), ["stop"])
                      }, [
                        vue.createElementVNode("text", null, "确认发货")
                      ], 8, ["onClick"])) : vue.createCommentVNode("v-if", true),
                      order.status === "pending_ship" ? (vue.openBlock(), vue.createElementBlock("view", {
                        key: 2,
                        class: "action-btn cancel-btn",
                        onClick: vue.withModifiers(($event) => $setup.handleCancel(order), ["stop"])
                      }, [
                        vue.createElementVNode("text", null, "取消订单")
                      ], 8, ["onClick"])) : vue.createCommentVNode("v-if", true)
                    ])
                  ])
                ]);
              }),
              128
              /* KEYED_FRAGMENT */
            )),
            vue.createElementVNode("view", { class: "load-more" }, [
              $setup.loading ? (vue.openBlock(), vue.createBlock($setup["MyLoading"], {
                key: 0,
                text: "加载中..."
              })) : $setup.noMore ? (vue.openBlock(), vue.createElementBlock("text", {
                key: 1,
                class: "no-more"
              }, "— 没有更多了 —")) : vue.createCommentVNode("v-if", true)
            ])
          ]))
        ],
        32
        /* NEED_HYDRATION */
      )
    ]);
  }
  const PagesDSellerOrders = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["render", _sfc_render$6], ["__scopeId", "data-v-12914c44"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/pagesD/seller/orders.vue"]]);
  const _sfc_main$6 = /* @__PURE__ */ vue.defineComponent({
    __name: "promotions",
    setup(__props, { expose: __expose }) {
      __expose();
      const couponList = vue.ref([]);
      const loading = vue.ref(false);
      const showAddForm = vue.ref(false);
      const submitting = vue.ref(false);
      const formData = vue.reactive({
        name: "",
        type: 1,
        value: "",
        minAmount: "",
        startTime: "",
        endTime: ""
      });
      async function fetchCoupons() {
        loading.value = true;
        try {
          const res = await getSellerCoupons();
          couponList.value = res ?? [];
        } catch (e) {
          formatAppLog("error", "at pagesD/seller/promotions.vue:207", "获取优惠券列表失败", e);
          uni.showToast({ title: "加载失败", icon: "none" });
        } finally {
          loading.value = false;
        }
      }
      function onStartTimeChange(e) {
        formData.startTime = e.detail.value;
      }
      function onEndTimeChange(e) {
        formData.endTime = e.detail.value;
      }
      function validateForm() {
        if (!formData.name.trim()) {
          uni.showToast({ title: "请输入优惠券名称", icon: "none" });
          return false;
        }
        const val = parseFloat(formData.value);
        if (isNaN(val) || val <= 0) {
          uni.showToast({ title: "请输入有效的优惠值", icon: "none" });
          return false;
        }
        if (formData.type === 2 && val >= 10) {
          uni.showToast({ title: "折扣值应小于10", icon: "none" });
          return false;
        }
        const min = parseFloat(formData.minAmount);
        if (isNaN(min) || min < 0) {
          uni.showToast({ title: "请输入有效的最低消费金额", icon: "none" });
          return false;
        }
        if (!formData.startTime) {
          uni.showToast({ title: "请选择开始时间", icon: "none" });
          return false;
        }
        if (!formData.endTime) {
          uni.showToast({ title: "请选择结束时间", icon: "none" });
          return false;
        }
        if (formData.startTime > formData.endTime) {
          uni.showToast({ title: "结束时间不能早于开始时间", icon: "none" });
          return false;
        }
        return true;
      }
      async function handleSubmit() {
        if (submitting.value || !validateForm())
          return;
        submitting.value = true;
        try {
          await saveCoupon({
            name: formData.name.trim(),
            type: formData.type,
            value: parseFloat(formData.value),
            minAmount: parseFloat(formData.minAmount) || 0,
            startTime: formData.startTime,
            endTime: formData.endTime,
            status: 0
            // 默认未开始
          });
          uni.showToast({ title: "创建成功", icon: "success" });
          closeForm();
          fetchCoupons();
        } catch (e) {
          formatAppLog("error", "at pagesD/seller/promotions.vue:277", "创建优惠券失败", e);
          uni.showToast({ title: "创建失败，请重试", icon: "none" });
        } finally {
          submitting.value = false;
        }
      }
      function closeForm() {
        showAddForm.value = false;
        submitting.value = false;
        Object.assign(formData, {
          name: "",
          type: 1,
          value: "",
          minAmount: "",
          startTime: "",
          endTime: ""
        });
      }
      async function handleToggleStatus(coupon) {
        const newStatus = coupon.status === 1 ? 0 : 1;
        const actionText = newStatus === 1 ? "启用" : "停用";
        const confirmed = await new Promise((resolve) => {
          uni.showModal({
            title: `确认${actionText}`,
            content: `确定${actionText}优惠券「${coupon.name || ""}」？`,
            confirmColor: "#E1251B",
            success: (res) => resolve(res.confirm)
          });
        });
        if (!confirmed)
          return;
        try {
          await updateCouponStatus(coupon.id, newStatus);
          coupon.status = newStatus;
          uni.showToast({ title: newStatus === 1 ? "已启用" : "已停用", icon: "success" });
        } catch (e) {
          formatAppLog("error", "at pagesD/seller/promotions.vue:319", "更新状态失败", e);
          uni.showToast({ title: "操作失败，请重试", icon: "none" });
        }
      }
      async function handleDelete(coupon) {
        const confirmed = await new Promise((resolve) => {
          uni.showModal({
            title: "删除优惠券",
            content: `确定删除优惠券「${coupon.name || ""}」？删除后不可恢复。`,
            confirmColor: "#E1251B",
            success: (res) => resolve(res.confirm)
          });
        });
        if (!confirmed)
          return;
        try {
          await deleteCoupon(coupon.id);
          couponList.value = couponList.value.filter((c) => c.id !== coupon.id);
          uni.showToast({ title: "已删除", icon: "success" });
        } catch (e) {
          formatAppLog("error", "at pagesD/seller/promotions.vue:342", "删除优惠券失败", e);
          uni.showToast({ title: "删除失败，请重试", icon: "none" });
        }
      }
      vue.onMounted(() => {
        fetchCoupons();
      });
      onPullDownRefresh(async () => {
        try {
          await fetchCoupons();
        } catch (e) {
          formatAppLog("error", "at pagesD/seller/promotions.vue:357", "刷新失败", e);
        } finally {
          uni.stopPullDownRefresh();
        }
      });
      const __returned__ = { couponList, loading, showAddForm, submitting, formData, fetchCoupons, onStartTimeChange, onEndTimeChange, validateForm, handleSubmit, closeForm, handleToggleStatus, handleDelete, MyNavBar, MyLoading, MyEmpty, CouponCard };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$5(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "seller-promotions-page" }, [
      vue.createVNode($setup["MyNavBar"], { title: "营销活动" }, {
        right: vue.withCtx(() => [
          vue.createElementVNode("view", {
            class: "nav-add-btn",
            onClick: _cache[0] || (_cache[0] = ($event) => $setup.showAddForm = true)
          }, [
            vue.createElementVNode("text", { class: "add-icon" }, "+")
          ])
        ]),
        _: 1
        /* STABLE */
      }),
      vue.createElementVNode("scroll-view", {
        "scroll-y": "",
        class: "coupon-scroll"
      }, [
        $setup.loading && $setup.couponList.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "state-box"
        }, [
          vue.createVNode($setup["MyLoading"], { text: "加载优惠券中..." })
        ])) : $setup.couponList.length === 0 && !$setup.loading ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 1,
          class: "state-box"
        }, [
          vue.createVNode($setup["MyEmpty"], {
            text: "暂无优惠券活动",
            "show-action": "",
            "action-text": "立即创建",
            onAction: _cache[1] || (_cache[1] = ($event) => $setup.showAddForm = true)
          })
        ])) : (vue.openBlock(), vue.createElementBlock("view", {
          key: 2,
          class: "coupon-list"
        }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($setup.couponList, (coupon) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                key: coupon.id,
                class: "coupon-wrapper"
              }, [
                vue.createVNode($setup["CouponCard"], { coupon }, null, 8, ["coupon"]),
                vue.createElementVNode("view", { class: "coupon-actions" }, [
                  vue.createElementVNode("view", { class: "coupon-action-left" }, [
                    vue.createElementVNode("text", { class: "action-label" }, "状态："),
                    vue.createElementVNode("view", {
                      class: vue.normalizeClass(["toggle-switch", { on: coupon.status === 1 }]),
                      onClick: vue.withModifiers(($event) => $setup.handleToggleStatus(coupon), ["stop"])
                    }, [
                      vue.createElementVNode("view", { class: "toggle-thumb" })
                    ], 10, ["onClick"]),
                    vue.createElementVNode(
                      "text",
                      { class: "toggle-text" },
                      vue.toDisplayString(coupon.status === 1 ? "已启用" : "已停用"),
                      1
                      /* TEXT */
                    )
                  ]),
                  vue.createElementVNode("view", { class: "action-btns" }, [
                    vue.createElementVNode("view", {
                      class: "action-btn delete-btn",
                      onClick: vue.withModifiers(($event) => $setup.handleDelete(coupon), ["stop"])
                    }, [
                      vue.createElementVNode("text", null, "删除")
                    ], 8, ["onClick"])
                  ])
                ])
              ]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ]))
      ]),
      $setup.showAddForm ? (vue.openBlock(), vue.createElementBlock("view", {
        key: 0,
        class: "modal-mask",
        onClick: vue.withModifiers($setup.closeForm, ["self"])
      }, [
        vue.createElementVNode("view", {
          class: "modal-content",
          onClick: _cache[7] || (_cache[7] = vue.withModifiers(() => {
          }, ["stop"]))
        }, [
          vue.createElementVNode("view", { class: "modal-header" }, [
            vue.createElementVNode("text", { class: "modal-title" }, "新增优惠券"),
            vue.createElementVNode("view", {
              class: "modal-close",
              onClick: $setup.closeForm
            }, [
              vue.createElementVNode("text", null, "×")
            ])
          ]),
          vue.createElementVNode("scroll-view", {
            "scroll-y": "",
            class: "modal-body"
          }, [
            vue.createElementVNode("view", { class: "form-group" }, [
              vue.createElementVNode("text", { class: "form-label" }, "优惠券名称"),
              vue.withDirectives(vue.createElementVNode(
                "input",
                {
                  "onUpdate:modelValue": _cache[2] || (_cache[2] = ($event) => $setup.formData.name = $event),
                  class: "form-input",
                  placeholder: "例：新人专享满减券",
                  maxlength: "30"
                },
                null,
                512
                /* NEED_PATCH */
              ), [
                [vue.vModelText, $setup.formData.name]
              ])
            ]),
            vue.createElementVNode("view", { class: "form-group" }, [
              vue.createElementVNode("text", { class: "form-label" }, "类型"),
              vue.createElementVNode("view", { class: "type-selector" }, [
                vue.createElementVNode(
                  "view",
                  {
                    class: vue.normalizeClass(["type-option", { active: $setup.formData.type === 1 }]),
                    onClick: _cache[3] || (_cache[3] = ($event) => $setup.formData.type = 1)
                  },
                  [
                    vue.createElementVNode("text", null, "满减")
                  ],
                  2
                  /* CLASS */
                ),
                vue.createElementVNode(
                  "view",
                  {
                    class: vue.normalizeClass(["type-option", { active: $setup.formData.type === 2 }]),
                    onClick: _cache[4] || (_cache[4] = ($event) => $setup.formData.type = 2)
                  },
                  [
                    vue.createElementVNode("text", null, "折扣")
                  ],
                  2
                  /* CLASS */
                )
              ])
            ]),
            vue.createElementVNode("view", { class: "form-group" }, [
              vue.createElementVNode(
                "text",
                { class: "form-label" },
                vue.toDisplayString($setup.formData.type === 1 ? "减免金额（元）" : "折扣值（如 8.5 折）"),
                1
                /* TEXT */
              ),
              vue.withDirectives(vue.createElementVNode("input", {
                "onUpdate:modelValue": _cache[5] || (_cache[5] = ($event) => $setup.formData.value = $event),
                class: "form-input",
                type: "digit",
                placeholder: $setup.formData.type === 1 ? "例：10" : "例：8.5"
              }, null, 8, ["placeholder"]), [
                [vue.vModelText, $setup.formData.value]
              ])
            ]),
            vue.createElementVNode("view", { class: "form-group" }, [
              vue.createElementVNode("text", { class: "form-label" }, "最低消费金额（元）"),
              vue.withDirectives(vue.createElementVNode(
                "input",
                {
                  "onUpdate:modelValue": _cache[6] || (_cache[6] = ($event) => $setup.formData.minAmount = $event),
                  class: "form-input",
                  type: "digit",
                  placeholder: "例：100（0 表示无门槛）"
                },
                null,
                512
                /* NEED_PATCH */
              ), [
                [vue.vModelText, $setup.formData.minAmount]
              ])
            ]),
            vue.createElementVNode("view", { class: "form-group" }, [
              vue.createElementVNode("text", { class: "form-label" }, "开始时间"),
              vue.createElementVNode("picker", {
                mode: "date",
                value: $setup.formData.startTime,
                onChange: $setup.onStartTimeChange
              }, [
                vue.createElementVNode("view", { class: "form-input picker-input" }, [
                  vue.createElementVNode(
                    "text",
                    {
                      class: vue.normalizeClass({ placeholder: !$setup.formData.startTime })
                    },
                    vue.toDisplayString($setup.formData.startTime || "请选择开始日期"),
                    3
                    /* TEXT, CLASS */
                  )
                ])
              ], 40, ["value"])
            ]),
            vue.createElementVNode("view", { class: "form-group" }, [
              vue.createElementVNode("text", { class: "form-label" }, "结束时间"),
              vue.createElementVNode("picker", {
                mode: "date",
                value: $setup.formData.endTime,
                onChange: $setup.onEndTimeChange
              }, [
                vue.createElementVNode("view", { class: "form-input picker-input" }, [
                  vue.createElementVNode(
                    "text",
                    {
                      class: vue.normalizeClass({ placeholder: !$setup.formData.endTime })
                    },
                    vue.toDisplayString($setup.formData.endTime || "请选择结束日期"),
                    3
                    /* TEXT, CLASS */
                  )
                ])
              ], 40, ["value"])
            ])
          ]),
          vue.createElementVNode("view", { class: "modal-footer" }, [
            vue.createElementVNode(
              "view",
              {
                class: vue.normalizeClass(["submit-btn", { disabled: $setup.submitting }]),
                onClick: $setup.handleSubmit
              },
              [
                $setup.submitting ? (vue.openBlock(), vue.createBlock($setup["MyLoading"], { key: 0 })) : (vue.openBlock(), vue.createElementBlock("text", { key: 1 }, "确认创建"))
              ],
              2
              /* CLASS */
            )
          ])
        ])
      ])) : vue.createCommentVNode("v-if", true)
    ]);
  }
  const PagesDSellerPromotions = /* @__PURE__ */ _export_sfc(_sfc_main$6, [["render", _sfc_render$5], ["__scopeId", "data-v-355c0721"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/pagesD/seller/promotions.vue"]]);
  const _sfc_main$5 = /* @__PURE__ */ vue.defineComponent({
    __name: "finance",
    setup(__props, { expose: __expose }) {
      __expose();
      const scrollHeight = vue.ref(0);
      const loading = vue.ref(true);
      const overview = vue.ref(null);
      const trendData = vue.ref([]);
      const topProducts = vue.ref([]);
      const recentOrders = vue.ref([]);
      const statCards = vue.computed(() => {
        const o = overview.value;
        const monthSales = (o == null ? void 0 : o.monthSales) ?? 0;
        const weekSales = (o == null ? void 0 : o.weekSales) ?? 0;
        return [
          { label: "总收入", value: (o == null ? void 0 : o.todaySales) ?? 0 },
          { label: "本月收入", value: monthSales },
          { label: "待结算", value: weekSales },
          { label: "已结算", value: Math.max(monthSales - weekSales, 0) }
        ];
      });
      const maxTrendAmount = vue.computed(() => {
        if (trendData.value.length === 0)
          return 1;
        return Math.max(...trendData.value.map((t) => t.amount), 1);
      });
      function formatMoney(val) {
        return val.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
      }
      function formatDate(dateStr) {
        const parts = dateStr.split("-");
        if (parts.length >= 3)
          return `${parts[1]}-${parts[2]}`;
        return dateStr;
      }
      function getBarWidth(amount) {
        return Math.round(amount / maxTrendAmount.value * 100);
      }
      function getRankClass(idx) {
        if (idx === 0)
          return "rank-1";
        if (idx === 1)
          return "rank-2";
        if (idx === 2)
          return "rank-3";
        return "";
      }
      function getStatusLabel(status) {
        const map = {
          PENDING: "待付款",
          PAID: "已付款",
          SHIPPED: "已发货",
          COMPLETED: "已完成",
          CANCELLED: "已取消"
        };
        return map[status] || status;
      }
      onLoad(() => {
        const sysInfo = uni.getSystemInfoSync();
        scrollHeight.value = sysInfo.windowHeight - 44;
        loadData();
      });
      async function loadData() {
        loading.value = true;
        try {
          const [overviewData, trendItems, productsData, ordersData] = await Promise.all([
            getFinanceOverview(),
            getFinanceTrend(7),
            getTopProducts(),
            getFinanceOrders({ page: 1, size: 5 })
          ]);
          overview.value = overviewData;
          trendData.value = trendItems ?? [];
          topProducts.value = productsData ?? [];
          recentOrders.value = (ordersData == null ? void 0 : ordersData.records) ?? ordersData ?? [];
        } catch (e) {
          formatAppLog("error", "at pagesD/seller/finance.vue:271", "加载财务数据失败", e);
          uni.showToast({ title: "数据加载失败", icon: "none" });
        } finally {
          loading.value = false;
        }
      }
      const __returned__ = { scrollHeight, loading, overview, trendData, topProducts, recentOrders, statCards, maxTrendAmount, formatMoney, formatDate, getBarWidth, getRankClass, getStatusLabel, loadData, MyNavBar, MyLoading };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$4(_ctx, _cache, $props, $setup, $data, $options) {
    var _a2, _b2, _c;
    return vue.openBlock(), vue.createElementBlock("view", { class: "finance-page" }, [
      vue.createVNode($setup["MyNavBar"], { title: "财务中心" }),
      vue.createElementVNode(
        "scroll-view",
        {
          class: "page-scroll",
          "scroll-y": "",
          style: vue.normalizeStyle({ height: $setup.scrollHeight + "px" })
        },
        [
          vue.createElementVNode("view", { class: "overview-header" }, [
            vue.createElementVNode("text", { class: "overview-title" }, "经营概览"),
            vue.createElementVNode("view", { class: "stat-grid" }, [
              vue.createElementVNode("view", { class: "stat-card" }, [
                vue.createElementVNode(
                  "text",
                  { class: "stat-value" },
                  "¥" + vue.toDisplayString($setup.formatMoney($setup.statCards[0].value)),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode(
                  "text",
                  { class: "stat-label" },
                  vue.toDisplayString($setup.statCards[0].label),
                  1
                  /* TEXT */
                )
              ]),
              vue.createElementVNode("view", { class: "stat-card" }, [
                vue.createElementVNode(
                  "text",
                  { class: "stat-value" },
                  "¥" + vue.toDisplayString($setup.formatMoney($setup.statCards[1].value)),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode(
                  "text",
                  { class: "stat-label" },
                  vue.toDisplayString($setup.statCards[1].label),
                  1
                  /* TEXT */
                )
              ]),
              vue.createElementVNode("view", { class: "stat-card" }, [
                vue.createElementVNode(
                  "text",
                  { class: "stat-value" },
                  "¥" + vue.toDisplayString($setup.formatMoney($setup.statCards[2].value)),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode(
                  "text",
                  { class: "stat-label" },
                  vue.toDisplayString($setup.statCards[2].label),
                  1
                  /* TEXT */
                )
              ]),
              vue.createElementVNode("view", { class: "stat-card" }, [
                vue.createElementVNode(
                  "text",
                  { class: "stat-value" },
                  "¥" + vue.toDisplayString($setup.formatMoney($setup.statCards[3].value)),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode(
                  "text",
                  { class: "stat-label" },
                  vue.toDisplayString($setup.statCards[3].label),
                  1
                  /* TEXT */
                )
              ])
            ])
          ]),
          $setup.loading ? (vue.openBlock(), vue.createBlock($setup["MyLoading"], {
            key: 0,
            text: "加载财务数据..."
          })) : (vue.openBlock(), vue.createElementBlock(
            vue.Fragment,
            { key: 1 },
            [
              vue.createElementVNode("view", { class: "metric-section" }, [
                vue.createElementVNode("view", { class: "metric-row" }, [
                  vue.createElementVNode("view", { class: "metric-item" }, [
                    vue.createElementVNode(
                      "text",
                      { class: "metric-num" },
                      vue.toDisplayString(((_a2 = $setup.overview) == null ? void 0 : _a2.todayOrders) ?? 0),
                      1
                      /* TEXT */
                    ),
                    vue.createElementVNode("text", { class: "metric-label" }, "今日订单")
                  ]),
                  vue.createElementVNode("view", { class: "metric-divider" }),
                  vue.createElementVNode("view", { class: "metric-item" }, [
                    vue.createElementVNode(
                      "text",
                      { class: "metric-num" },
                      vue.toDisplayString(((_b2 = $setup.overview) == null ? void 0 : _b2.validOrders) ?? 0),
                      1
                      /* TEXT */
                    ),
                    vue.createElementVNode("text", { class: "metric-label" }, "有效订单")
                  ]),
                  vue.createElementVNode("view", { class: "metric-divider" }),
                  vue.createElementVNode("view", { class: "metric-item" }, [
                    vue.createElementVNode(
                      "text",
                      { class: "metric-num" },
                      "¥" + vue.toDisplayString($setup.formatMoney(((_c = $setup.overview) == null ? void 0 : _c.avgOrderAmount) ?? 0)),
                      1
                      /* TEXT */
                    ),
                    vue.createElementVNode("text", { class: "metric-label" }, "笔均客单")
                  ])
                ])
              ]),
              vue.createElementVNode("view", { class: "section-card" }, [
                vue.createElementVNode("view", { class: "section-header" }, [
                  vue.createElementVNode("text", { class: "section-title" }, "收入趋势"),
                  vue.createElementVNode(
                    "text",
                    { class: "section-subtitle" },
                    "近" + vue.toDisplayString($setup.trendData.length) + "日",
                    1
                    /* TEXT */
                  )
                ]),
                $setup.trendData.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
                  key: 0,
                  class: "section-empty"
                }, [
                  vue.createElementVNode("text", { class: "empty-text" }, "暂无趋势数据")
                ])) : (vue.openBlock(), vue.createElementBlock("view", {
                  key: 1,
                  class: "trend-list"
                }, [
                  (vue.openBlock(true), vue.createElementBlock(
                    vue.Fragment,
                    null,
                    vue.renderList($setup.trendData, (item, idx) => {
                      return vue.openBlock(), vue.createElementBlock("view", {
                        key: idx,
                        class: "trend-item"
                      }, [
                        vue.createElementVNode(
                          "text",
                          { class: "trend-date" },
                          vue.toDisplayString($setup.formatDate(item.date)),
                          1
                          /* TEXT */
                        ),
                        vue.createElementVNode("view", { class: "trend-bar-wrap" }, [
                          vue.createElementVNode(
                            "view",
                            {
                              class: "trend-bar",
                              style: vue.normalizeStyle({ width: $setup.getBarWidth(item.amount) + "%" })
                            },
                            null,
                            4
                            /* STYLE */
                          )
                        ]),
                        vue.createElementVNode(
                          "text",
                          { class: "trend-amount" },
                          "¥" + vue.toDisplayString($setup.formatMoney(item.amount)),
                          1
                          /* TEXT */
                        )
                      ]);
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  ))
                ]))
              ]),
              vue.createElementVNode("view", { class: "section-card" }, [
                vue.createElementVNode("view", { class: "section-header" }, [
                  vue.createElementVNode("text", { class: "section-title" }, "热销排行")
                ]),
                $setup.topProducts.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
                  key: 0,
                  class: "section-empty"
                }, [
                  vue.createElementVNode("text", { class: "empty-text" }, "暂无热销数据")
                ])) : (vue.openBlock(), vue.createElementBlock("view", {
                  key: 1,
                  class: "product-list"
                }, [
                  (vue.openBlock(true), vue.createElementBlock(
                    vue.Fragment,
                    null,
                    vue.renderList($setup.topProducts, (item, idx) => {
                      return vue.openBlock(), vue.createElementBlock("view", {
                        key: item.productId,
                        class: "product-item"
                      }, [
                        vue.createElementVNode(
                          "view",
                          {
                            class: vue.normalizeClass(["rank-badge", $setup.getRankClass(idx)])
                          },
                          [
                            vue.createElementVNode(
                              "text",
                              { class: "rank-text" },
                              vue.toDisplayString(idx + 1),
                              1
                              /* TEXT */
                            )
                          ],
                          2
                          /* CLASS */
                        ),
                        vue.createElementVNode("view", { class: "product-info" }, [
                          vue.createElementVNode(
                            "text",
                            { class: "product-name" },
                            vue.toDisplayString(item.productName),
                            1
                            /* TEXT */
                          ),
                          vue.createElementVNode("view", { class: "product-meta" }, [
                            vue.createElementVNode(
                              "text",
                              { class: "meta-text" },
                              "销量 " + vue.toDisplayString(item.quantity),
                              1
                              /* TEXT */
                            ),
                            vue.createElementVNode("text", { class: "meta-dot" }, "·"),
                            vue.createElementVNode(
                              "text",
                              { class: "meta-text" },
                              "¥" + vue.toDisplayString($setup.formatMoney(item.amount)),
                              1
                              /* TEXT */
                            )
                          ])
                        ])
                      ]);
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  ))
                ]))
              ]),
              vue.createElementVNode("view", { class: "section-card" }, [
                vue.createElementVNode("view", { class: "section-header" }, [
                  vue.createElementVNode("text", { class: "section-title" }, "最近订单")
                ]),
                $setup.recentOrders.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
                  key: 0,
                  class: "section-empty"
                }, [
                  vue.createElementVNode("text", { class: "empty-text" }, "暂无订单数据")
                ])) : (vue.openBlock(), vue.createElementBlock("view", {
                  key: 1,
                  class: "order-list"
                }, [
                  (vue.openBlock(true), vue.createElementBlock(
                    vue.Fragment,
                    null,
                    vue.renderList($setup.recentOrders, (order) => {
                      return vue.openBlock(), vue.createElementBlock("view", {
                        key: order.orderId,
                        class: "order-item"
                      }, [
                        vue.createElementVNode("view", { class: "order-top" }, [
                          vue.createElementVNode(
                            "text",
                            { class: "order-no" },
                            vue.toDisplayString(order.orderNo),
                            1
                            /* TEXT */
                          ),
                          vue.createElementVNode(
                            "view",
                            {
                              class: vue.normalizeClass(["order-status", "status-" + order.status])
                            },
                            [
                              vue.createElementVNode(
                                "text",
                                { class: "status-text" },
                                vue.toDisplayString($setup.getStatusLabel(order.status)),
                                1
                                /* TEXT */
                              )
                            ],
                            2
                            /* CLASS */
                          )
                        ]),
                        vue.createElementVNode("view", { class: "order-bottom" }, [
                          vue.createElementVNode(
                            "text",
                            { class: "order-time" },
                            vue.toDisplayString(order.createTime),
                            1
                            /* TEXT */
                          ),
                          vue.createElementVNode(
                            "text",
                            { class: "order-amount" },
                            "¥" + vue.toDisplayString($setup.formatMoney(order.payAmount)),
                            1
                            /* TEXT */
                          )
                        ])
                      ]);
                    }),
                    128
                    /* KEYED_FRAGMENT */
                  ))
                ]))
              ]),
              vue.createElementVNode("view", { class: "footer-spacer" })
            ],
            64
            /* STABLE_FRAGMENT */
          ))
        ],
        4
        /* STYLE */
      )
    ]);
  }
  const PagesDSellerFinance = /* @__PURE__ */ _export_sfc(_sfc_main$5, [["render", _sfc_render$4], ["__scopeId", "data-v-25fb270d"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/pagesD/seller/finance.vue"]]);
  function adminLogin(data) {
    return http.post("/admin/login", data);
  }
  function getDashboard() {
    return http.get("/admin/dashboard");
  }
  function getAdminProducts(params) {
    return http.get("/admin/product/list", params);
  }
  function deleteAdminProduct(id) {
    return http.delete(`/admin/product/${id}`);
  }
  function getAdminOrders(params) {
    return http.get("/admin/order/list", params);
  }
  function shipAdminOrder(id) {
    return http.put(`/admin/order/${id}/ship`);
  }
  function cancelAdminOrder(id) {
    return http.put(`/admin/order/${id}/cancel`);
  }
  function getAdminUsers(params) {
    return http.get("/admin/user/list", params);
  }
  function updateUserStatus(id, role) {
    return http.put(`/admin/user/${id}/status`, { role });
  }
  const useAdminStore = /* @__PURE__ */ defineStore("admin", () => {
    const token = vue.ref(uni.getStorageSync("adminToken") || "");
    const userInfo = vue.ref(null);
    const isLoggedIn = vue.computed(() => !!token.value);
    async function login2(username, password) {
      const res = await adminLogin({ username, password });
      token.value = res.token;
      userInfo.value = res.user;
      uni.setStorageSync("adminToken", res.token);
      uni.setStorageSync("adminInfo", JSON.stringify(res.user));
      return res.user;
    }
    function initFromStorage() {
      const storedToken = uni.getStorageSync("adminToken");
      const storedUser = uni.getStorageSync("adminInfo");
      if (storedToken) {
        token.value = storedToken;
      }
      if (storedUser) {
        try {
          userInfo.value = JSON.parse(storedUser);
        } catch (e) {
          userInfo.value = null;
        }
      }
    }
    function logout() {
      token.value = "";
      userInfo.value = null;
      uni.removeStorageSync("adminToken");
      uni.removeStorageSync("adminInfo");
      uni.reLaunch({ url: "/pages/login/login" });
    }
    return {
      token,
      userInfo,
      isLoggedIn,
      login: login2,
      initFromStorage,
      logout
    };
  });
  const _sfc_main$4 = /* @__PURE__ */ vue.defineComponent({
    __name: "index",
    setup(__props, { expose: __expose }) {
      __expose();
      const adminStore = useAdminStore();
      adminStore.initFromStorage();
      const adminInitial = vue.computed(() => {
        var _a2, _b2;
        const name = ((_a2 = adminStore.userInfo) == null ? void 0 : _a2.nickname) || ((_b2 = adminStore.userInfo) == null ? void 0 : _b2.username) || "A";
        return name.charAt(0).toUpperCase();
      });
      const dashboardData = vue.ref({
        productCount: 0,
        userCount: 0,
        todayOrders: 0,
        todayRevenue: 0
      });
      const statsList = vue.computed(() => [
        {
          icon: "📦",
          label: "商品数量",
          value: dashboardData.value.productCount,
          bgColor: "rgba(225, 37, 27, 0.1)"
        },
        {
          icon: "👥",
          label: "用户数量",
          value: dashboardData.value.userCount,
          bgColor: "rgba(255, 106, 0, 0.1)"
        },
        {
          icon: "📋",
          label: "今日订单",
          value: dashboardData.value.todayOrders,
          bgColor: "rgba(0, 181, 120, 0.1)"
        },
        {
          icon: "💰",
          label: "今日收入",
          value: `¥${dashboardData.value.todayRevenue.toFixed(2)}`,
          bgColor: "rgba(64, 158, 255, 0.1)"
        }
      ]);
      const navItems = [
        {
          icon: "🛒",
          label: "商品管理",
          url: "/pagesE/admin/products",
          bgColor: "linear-gradient(135deg, #E1251B, #FF6A00)"
        },
        {
          icon: "📝",
          label: "订单管理",
          url: "/pagesE/admin/orders",
          bgColor: "linear-gradient(135deg, #409EFF, #36D1DC)"
        },
        {
          icon: "👤",
          label: "用户管理",
          url: "/pagesE/admin/users",
          bgColor: "linear-gradient(135deg, #00B578, #36D1DC)"
        }
      ];
      async function loadDashboard() {
        try {
          const data = await getDashboard();
          dashboardData.value = data;
        } catch (e) {
          formatAppLog("error", "at pagesE/admin/index.vue:145", "获取仪表盘数据失败", e);
        }
      }
      function goPage(url) {
        uni.navigateTo({ url });
      }
      function handleLogout() {
        uni.showModal({
          title: "提示",
          content: "确定退出登录吗？",
          success: (res) => {
            if (res.confirm) {
              adminStore.logout();
            }
          }
        });
      }
      vue.onMounted(() => {
        loadDashboard();
      });
      const __returned__ = { adminStore, adminInitial, dashboardData, statsList, navItems, loadDashboard, goPage, handleLogout, MyNavBar };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$3(_ctx, _cache, $props, $setup, $data, $options) {
    var _a2, _b2;
    return vue.openBlock(), vue.createElementBlock("view", { class: "admin-page" }, [
      vue.createElementVNode("view", { class: "navbar-wrapper" }, [
        vue.createVNode($setup["MyNavBar"], {
          title: "管理后台",
          showBack: true
        })
      ]),
      vue.createElementVNode("view", { class: "admin-header" }, [
        $setup.adminStore.isLoggedIn ? (vue.openBlock(), vue.createElementBlock("view", {
          key: 0,
          class: "admin-avatar-row"
        }, [
          vue.createElementVNode("view", { class: "admin-avatar" }, [
            vue.createElementVNode(
              "text",
              { class: "avatar-text" },
              vue.toDisplayString($setup.adminInitial),
              1
              /* TEXT */
            )
          ]),
          vue.createElementVNode("view", { class: "admin-info" }, [
            vue.createElementVNode(
              "text",
              { class: "admin-name" },
              vue.toDisplayString(((_a2 = $setup.adminStore.userInfo) == null ? void 0 : _a2.nickname) || ((_b2 = $setup.adminStore.userInfo) == null ? void 0 : _b2.username) || "管理员"),
              1
              /* TEXT */
            ),
            vue.createElementVNode("text", { class: "admin-role" }, "系统管理员")
          ])
        ])) : vue.createCommentVNode("v-if", true)
      ]),
      vue.createElementVNode("view", { class: "stats-card" }, [
        vue.createElementVNode("view", { class: "stats-grid" }, [
          (vue.openBlock(true), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($setup.statsList, (stat, idx) => {
              return vue.openBlock(), vue.createElementBlock("view", {
                class: "stat-item",
                key: idx
              }, [
                vue.createElementVNode(
                  "view",
                  {
                    class: "stat-icon-wrap",
                    style: vue.normalizeStyle({ background: stat.bgColor })
                  },
                  [
                    vue.createElementVNode(
                      "text",
                      { class: "stat-icon" },
                      vue.toDisplayString(stat.icon),
                      1
                      /* TEXT */
                    )
                  ],
                  4
                  /* STYLE */
                ),
                vue.createElementVNode(
                  "text",
                  { class: "stat-value" },
                  vue.toDisplayString(stat.value),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode(
                  "text",
                  { class: "stat-label" },
                  vue.toDisplayString(stat.label),
                  1
                  /* TEXT */
                )
              ]);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])
      ]),
      vue.createElementVNode("view", { class: "nav-section" }, [
        vue.createElementVNode("view", { class: "section-header" }, [
          vue.createElementVNode("text", { class: "section-title" }, "快捷操作")
        ]),
        vue.createElementVNode("view", { class: "nav-grid" }, [
          (vue.openBlock(), vue.createElementBlock(
            vue.Fragment,
            null,
            vue.renderList($setup.navItems, (item, idx) => {
              return vue.createElementVNode("view", {
                class: "nav-item",
                key: idx,
                onClick: ($event) => $setup.goPage(item.url)
              }, [
                vue.createElementVNode(
                  "view",
                  {
                    class: "nav-icon-wrap",
                    style: vue.normalizeStyle({ background: item.bgColor })
                  },
                  [
                    vue.createElementVNode(
                      "text",
                      { class: "nav-icon" },
                      vue.toDisplayString(item.icon),
                      1
                      /* TEXT */
                    )
                  ],
                  4
                  /* STYLE */
                ),
                vue.createElementVNode(
                  "text",
                  { class: "nav-text" },
                  vue.toDisplayString(item.label),
                  1
                  /* TEXT */
                ),
                vue.createElementVNode("text", { class: "nav-arrow" }, "›")
              ], 8, ["onClick"]);
            }),
            64
            /* STABLE_FRAGMENT */
          ))
        ])
      ]),
      vue.createElementVNode("view", { class: "logout-section" }, [
        vue.createElementVNode("view", {
          class: "logout-btn",
          onClick: $setup.handleLogout
        }, [
          vue.createElementVNode("text", { class: "logout-text" }, "退出登录")
        ])
      ])
    ]);
  }
  const PagesEAdminIndex = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["render", _sfc_render$3], ["__scopeId", "data-v-c5fcd342"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/pagesE/admin/index.vue"]]);
  const _sfc_main$3 = /* @__PURE__ */ vue.defineComponent({
    __name: "products",
    setup(__props, { expose: __expose }) {
      __expose();
      const keyword = vue.ref("");
      const currentCategory = vue.ref(null);
      const list = vue.ref([]);
      const loading = vue.ref(false);
      const page = vue.ref(1);
      const totalPages = vue.ref(1);
      const categoryTabs = [
        { label: "全部", value: null },
        { label: "热门", value: -1 },
        { label: "新品", value: -2 },
        { label: "秒杀", value: -3 }
      ];
      vue.onMounted(() => {
        loadProducts();
      });
      onPullDownRefresh(async () => {
        try {
          await loadProducts(true);
        } catch (e) {
          formatAppLog("error", "at pagesE/admin/products.vue:120", "刷新失败", e);
        } finally {
          uni.stopPullDownRefresh();
        }
      });
      async function loadProducts(reset = false) {
        if (reset) {
          page.value = 1;
          list.value = [];
        }
        loading.value = true;
        try {
          const params = {
            page: page.value,
            size: 10
          };
          if (keyword.value) {
            params.keyword = keyword.value;
          }
          if (currentCategory.value !== null) {
            if (currentCategory.value === -1)
              params.isHot = true;
            else if (currentCategory.value === -2)
              params.isNew = true;
            else if (currentCategory.value === -3)
              params.isSeckill = true;
            else
              params.categoryId = currentCategory.value;
          }
          const res = await getAdminProducts(params);
          if (reset || page.value === 1) {
            list.value = res.list || [];
          } else {
            list.value = [...list.value, ...res.list || []];
          }
          totalPages.value = res.totalPages || 1;
        } catch (e) {
          formatAppLog("error", "at pagesE/admin/products.vue:160", "获取商品列表失败", e);
        } finally {
          loading.value = false;
        }
      }
      function handleSearch() {
        loadProducts(true);
      }
      function switchCategory(value) {
        currentCategory.value = value;
        loadProducts(true);
      }
      function loadMore() {
        if (page.value < totalPages.value && !loading.value) {
          page.value++;
          loadProducts();
        }
      }
      function handleEdit(item) {
        uni.navigateTo({ url: `/pagesD/seller/product-edit?id=${item.id}` });
      }
      async function handleDelete(item) {
        const modalRes = await new Promise((resolve) => {
          uni.showModal({
            title: "确认删除",
            content: `确定要删除商品「${item.name}」吗？删除后不可恢复。`,
            confirmColor: "#E1251B",
            success: resolve
          });
        });
        if (!modalRes.confirm)
          return;
        try {
          await deleteAdminProduct(item.id);
          uni.showToast({ title: "删除成功", icon: "success" });
          loadProducts(true);
        } catch (e) {
          formatAppLog("error", "at pagesE/admin/products.vue:213", "删除商品失败", e);
          uni.showToast({ title: "删除失败", icon: "none" });
        }
      }
      const __returned__ = { keyword, currentCategory, list, loading, page, totalPages, categoryTabs, loadProducts, handleSearch, switchCategory, loadMore, handleEdit, handleDelete, MyNavBar, MyLoading, MyEmpty, SearchBar };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$2(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "admin-products-page" }, [
      vue.createVNode($setup["MyNavBar"], { title: "商品管理" }),
      vue.createElementVNode("view", { class: "filter-section" }, [
        vue.createElementVNode("view", { class: "search-row" }, [
          vue.createVNode($setup["SearchBar"], {
            modelValue: $setup.keyword,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.keyword = $event),
            placeholder: "搜索商品名称",
            onSearch: $setup.handleSearch
          }, null, 8, ["modelValue"])
        ]),
        vue.createElementVNode("scroll-view", {
          "scroll-x": "",
          class: "category-scroll"
        }, [
          vue.createElementVNode("view", { class: "category-list" }, [
            (vue.openBlock(), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($setup.categoryTabs, (cat) => {
                return vue.createElementVNode("view", {
                  key: cat.value,
                  class: vue.normalizeClass(["category-tag", { active: $setup.currentCategory === cat.value }]),
                  onClick: ($event) => $setup.switchCategory(cat.value)
                }, [
                  vue.createElementVNode(
                    "text",
                    { class: "category-tag-text" },
                    vue.toDisplayString(cat.label),
                    1
                    /* TEXT */
                  )
                ], 10, ["onClick"]);
              }),
              64
              /* STABLE_FRAGMENT */
            ))
          ])
        ])
      ]),
      vue.createElementVNode(
        "scroll-view",
        {
          "scroll-y": "",
          class: "product-scroll",
          onScrolltolower: $setup.loadMore
        },
        [
          $setup.loading && $setup.list.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 0,
            class: "state-box"
          }, [
            vue.createVNode($setup["MyLoading"], { text: "加载商品中..." })
          ])) : !$setup.loading && $setup.list.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 1,
            class: "state-box"
          }, [
            vue.createVNode($setup["MyEmpty"], { text: "暂无商品数据" })
          ])) : (vue.openBlock(), vue.createElementBlock("view", {
            key: 2,
            class: "product-list"
          }, [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($setup.list, (item) => {
                return vue.openBlock(), vue.createElementBlock("view", {
                  key: item.id,
                  class: "product-card"
                }, [
                  vue.createElementVNode("view", { class: "card-left" }, [
                    vue.createElementVNode("image", {
                      class: "product-img",
                      src: item.mainImage || "/static/images/default-product.png",
                      mode: "aspectFill"
                    }, null, 8, ["src"])
                  ]),
                  vue.createElementVNode("view", { class: "card-right" }, [
                    vue.createElementVNode("view", { class: "info-top" }, [
                      vue.createElementVNode(
                        "text",
                        { class: "product-name ellipsis-2" },
                        vue.toDisplayString(item.name),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode(
                        "view",
                        {
                          class: vue.normalizeClass(["status-badge", item.status === 1 ? "on" : "off"])
                        },
                        [
                          vue.createElementVNode(
                            "text",
                            { class: "status-badge-text" },
                            vue.toDisplayString(item.status === 1 ? "上架" : "下架"),
                            1
                            /* TEXT */
                          )
                        ],
                        2
                        /* CLASS */
                      )
                    ]),
                    vue.createElementVNode("view", { class: "info-mid" }, [
                      vue.createElementVNode("view", { class: "price-row" }, [
                        vue.createElementVNode("text", { class: "price-symbol" }, "¥"),
                        vue.createElementVNode(
                          "text",
                          { class: "price-value" },
                          vue.toDisplayString((item.price ?? item.minPrice ?? 0).toFixed(2)),
                          1
                          /* TEXT */
                        ),
                        item.originalPrice ? (vue.openBlock(), vue.createElementBlock(
                          "text",
                          {
                            key: 0,
                            class: "original-price"
                          },
                          "¥" + vue.toDisplayString(item.originalPrice.toFixed(2)),
                          1
                          /* TEXT */
                        )) : vue.createCommentVNode("v-if", true)
                      ]),
                      vue.createElementVNode(
                        "text",
                        { class: "stock-text" },
                        "库存 " + vue.toDisplayString(item.totalStock ?? "-"),
                        1
                        /* TEXT */
                      )
                    ]),
                    vue.createElementVNode("view", { class: "info-bottom" }, [
                      vue.createElementVNode("view", {
                        class: "action-btn edit-btn",
                        onClick: ($event) => $setup.handleEdit(item)
                      }, [
                        vue.createElementVNode("text", { class: "action-btn-text" }, "编辑")
                      ], 8, ["onClick"]),
                      vue.createElementVNode("view", {
                        class: "action-btn delete-btn",
                        onClick: ($event) => $setup.handleDelete(item)
                      }, [
                        vue.createElementVNode("text", { class: "action-btn-text" }, "删除")
                      ], 8, ["onClick"])
                    ])
                  ])
                ]);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ]))
        ],
        32
        /* NEED_HYDRATION */
      )
    ]);
  }
  const PagesEAdminProducts = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["render", _sfc_render$2], ["__scopeId", "data-v-683cf249"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/pagesE/admin/products.vue"]]);
  const _sfc_main$2 = /* @__PURE__ */ vue.defineComponent({
    __name: "orders",
    setup(__props, { expose: __expose }) {
      __expose();
      const currentStatus = vue.ref("");
      const list = vue.ref([]);
      const loading = vue.ref(false);
      const page = vue.ref(1);
      const totalPages = vue.ref(1);
      const statusTabs = [
        { label: "全部", value: "" },
        { label: "待发货", value: "pending_ship" },
        { label: "已发货", value: "pending_receipt" },
        { label: "已完成", value: "completed" },
        { label: "已取消", value: "cancelled" }
      ];
      const statusMap = {
        pending_payment: "待付款",
        pending_ship: "待发货",
        pending_receipt: "已发货",
        completed: "已完成",
        cancelled: "已取消"
      };
      vue.onMounted(() => {
        loadOrders2();
      });
      onPullDownRefresh(async () => {
        try {
          await loadOrders2(true);
        } catch (e) {
          formatAppLog("error", "at pagesE/admin/orders.vue:153", "刷新失败", e);
        } finally {
          uni.stopPullDownRefresh();
        }
      });
      async function loadOrders2(reset = false) {
        if (reset) {
          page.value = 1;
          list.value = [];
        }
        loading.value = true;
        try {
          const params = {
            page: page.value,
            size: 10
          };
          if (currentStatus.value) {
            params.status = currentStatus.value;
          }
          const res = await getAdminOrders(params);
          if (reset || page.value === 1) {
            list.value = res.list || [];
          } else {
            list.value = [...list.value, ...res.list || []];
          }
          totalPages.value = res.totalPages || 1;
        } catch (e) {
          formatAppLog("error", "at pagesE/admin/orders.vue:185", "获取订单列表失败", e);
        } finally {
          loading.value = false;
        }
      }
      function switchStatus(status) {
        currentStatus.value = status;
        loadOrders2(true);
      }
      function loadMore() {
        if (page.value < totalPages.value && !loading.value) {
          page.value++;
          loadOrders2();
        }
      }
      function parseItems(items) {
        if (Array.isArray(items))
          return items;
        try {
          return JSON.parse(items);
        } catch {
          return [];
        }
      }
      async function handleShip(order) {
        const modalRes = await new Promise((resolve) => {
          uni.showModal({
            title: "确认发货",
            content: `确定要对订单「${order.orderNo}」进行发货操作吗？`,
            confirmColor: "#E1251B",
            success: resolve
          });
        });
        if (!modalRes.confirm)
          return;
        try {
          await shipAdminOrder(order.id);
          uni.showToast({ title: "发货成功", icon: "success" });
          loadOrders2(true);
        } catch (e) {
          formatAppLog("error", "at pagesE/admin/orders.vue:239", "发货失败", e);
          uni.showToast({ title: "发货失败", icon: "none" });
        }
      }
      async function handleCancel(order) {
        const modalRes = await new Promise((resolve) => {
          uni.showModal({
            title: "取消订单",
            content: `确定要取消订单「${order.orderNo}」吗？取消后不可恢复。`,
            confirmColor: "#E1251B",
            success: resolve
          });
        });
        if (!modalRes.confirm)
          return;
        try {
          await cancelAdminOrder(order.id);
          uni.showToast({ title: "已取消", icon: "success" });
          loadOrders2(true);
        } catch (e) {
          formatAppLog("error", "at pagesE/admin/orders.vue:264", "取消订单失败", e);
          uni.showToast({ title: "取消失败", icon: "none" });
        }
      }
      const __returned__ = { currentStatus, list, loading, page, totalPages, statusTabs, statusMap, loadOrders: loadOrders2, switchStatus, loadMore, parseItems, handleShip, handleCancel, MyNavBar, MyLoading, MyEmpty };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render$1(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "admin-orders-page" }, [
      vue.createVNode($setup["MyNavBar"], { title: "订单管理" }),
      vue.createElementVNode("view", { class: "tab-section" }, [
        vue.createElementVNode("scroll-view", {
          "scroll-x": "",
          class: "tab-scroll"
        }, [
          vue.createElementVNode("view", { class: "tab-list" }, [
            (vue.openBlock(), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($setup.statusTabs, (tab) => {
                return vue.createElementVNode("view", {
                  key: tab.value,
                  class: vue.normalizeClass(["tab-item", { active: $setup.currentStatus === tab.value }]),
                  onClick: ($event) => $setup.switchStatus(tab.value)
                }, [
                  vue.createElementVNode(
                    "text",
                    { class: "tab-text" },
                    vue.toDisplayString(tab.label),
                    1
                    /* TEXT */
                  ),
                  $setup.currentStatus === tab.value ? (vue.openBlock(), vue.createElementBlock("view", {
                    key: 0,
                    class: "tab-indicator"
                  })) : vue.createCommentVNode("v-if", true)
                ], 10, ["onClick"]);
              }),
              64
              /* STABLE_FRAGMENT */
            ))
          ])
        ])
      ]),
      vue.createElementVNode(
        "scroll-view",
        {
          "scroll-y": "",
          class: "order-scroll",
          onScrolltolower: $setup.loadMore
        },
        [
          $setup.loading && $setup.list.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 0,
            class: "state-box"
          }, [
            vue.createVNode($setup["MyLoading"], { text: "加载订单中..." })
          ])) : !$setup.loading && $setup.list.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 1,
            class: "state-box"
          }, [
            vue.createVNode($setup["MyEmpty"], { text: "暂无订单数据" })
          ])) : (vue.openBlock(), vue.createElementBlock("view", {
            key: 2,
            class: "order-list"
          }, [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($setup.list, (order) => {
                return vue.openBlock(), vue.createElementBlock("view", {
                  key: order.id,
                  class: "order-card"
                }, [
                  vue.createElementVNode("view", { class: "card-header" }, [
                    vue.createElementVNode(
                      "text",
                      { class: "order-no" },
                      "订单号: " + vue.toDisplayString(order.orderNo),
                      1
                      /* TEXT */
                    ),
                    vue.createElementVNode(
                      "text",
                      {
                        class: vue.normalizeClass(["order-status", "status-" + order.status])
                      },
                      vue.toDisplayString($setup.statusMap[order.status] || order.status),
                      3
                      /* TEXT, CLASS */
                    )
                  ]),
                  vue.createElementVNode("view", { class: "card-items" }, [
                    (vue.openBlock(true), vue.createElementBlock(
                      vue.Fragment,
                      null,
                      vue.renderList($setup.parseItems(order.items), (item, idx) => {
                        return vue.openBlock(), vue.createElementBlock("view", {
                          key: idx,
                          class: "order-item"
                        }, [
                          vue.createElementVNode("image", {
                            class: "item-img",
                            src: item.image || "/static/images/default-product.png",
                            mode: "aspectFill"
                          }, null, 8, ["src"]),
                          vue.createElementVNode("view", { class: "item-info" }, [
                            vue.createElementVNode(
                              "text",
                              { class: "item-name ellipsis" },
                              vue.toDisplayString(item.productName),
                              1
                              /* TEXT */
                            ),
                            item.spec ? (vue.openBlock(), vue.createElementBlock(
                              "text",
                              {
                                key: 0,
                                class: "item-spec"
                              },
                              vue.toDisplayString(item.spec),
                              1
                              /* TEXT */
                            )) : vue.createCommentVNode("v-if", true)
                          ]),
                          vue.createElementVNode("view", { class: "item-right" }, [
                            vue.createElementVNode(
                              "text",
                              { class: "item-price" },
                              "¥" + vue.toDisplayString(item.price.toFixed(2)),
                              1
                              /* TEXT */
                            ),
                            vue.createElementVNode(
                              "text",
                              { class: "item-qty" },
                              "×" + vue.toDisplayString(item.quantity),
                              1
                              /* TEXT */
                            )
                          ])
                        ]);
                      }),
                      128
                      /* KEYED_FRAGMENT */
                    ))
                  ]),
                  vue.createElementVNode("view", { class: "card-footer" }, [
                    vue.createElementVNode("view", { class: "footer-info" }, [
                      vue.createElementVNode(
                        "text",
                        { class: "buyer-text" },
                        "买家: " + vue.toDisplayString(order.consignee || "未知"),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode(
                        "text",
                        { class: "pay-time" },
                        vue.toDisplayString(order.createTime || ""),
                        1
                        /* TEXT */
                      )
                    ]),
                    vue.createElementVNode("view", { class: "footer-right" }, [
                      vue.createElementVNode("text", { class: "total-text" }, [
                        vue.createTextVNode(" 合计: "),
                        vue.createElementVNode(
                          "text",
                          { class: "total-price" },
                          "¥" + vue.toDisplayString((order.payAmount ?? order.totalAmount ?? 0).toFixed(2)),
                          1
                          /* TEXT */
                        )
                      ])
                    ])
                  ]),
                  order.status === "pending_ship" || order.status === "pending_receipt" ? (vue.openBlock(), vue.createElementBlock("view", {
                    key: 0,
                    class: "card-actions"
                  }, [
                    order.status === "pending_ship" ? (vue.openBlock(), vue.createElementBlock("view", {
                      key: 0,
                      class: "action-btn ship-btn",
                      onClick: ($event) => $setup.handleShip(order)
                    }, [
                      vue.createElementVNode("text", { class: "action-btn-text" }, "确认发货")
                    ], 8, ["onClick"])) : vue.createCommentVNode("v-if", true),
                    order.status === "pending_ship" ? (vue.openBlock(), vue.createElementBlock("view", {
                      key: 1,
                      class: "action-btn cancel-btn",
                      onClick: ($event) => $setup.handleCancel(order)
                    }, [
                      vue.createElementVNode("text", { class: "action-btn-text" }, "取消订单")
                    ], 8, ["onClick"])) : vue.createCommentVNode("v-if", true)
                  ])) : vue.createCommentVNode("v-if", true)
                ]);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ]))
        ],
        32
        /* NEED_HYDRATION */
      )
    ]);
  }
  const PagesEAdminOrders = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["render", _sfc_render$1], ["__scopeId", "data-v-396b2c40"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/pagesE/admin/orders.vue"]]);
  const _sfc_main$1 = /* @__PURE__ */ vue.defineComponent({
    __name: "users",
    setup(__props, { expose: __expose }) {
      __expose();
      const keyword = vue.ref("");
      const currentRole = vue.ref("");
      const list = vue.ref([]);
      const loading = vue.ref(false);
      const page = vue.ref(1);
      const totalPages = vue.ref(1);
      const roleTabs = [
        { label: "全部", value: "" },
        { label: "顾客", value: "user" },
        { label: "商家", value: "seller" },
        { label: "管理员", value: "admin" }
      ];
      const roleMap = {
        user: "顾客",
        seller: "商家",
        admin: "管理员"
      };
      vue.onMounted(() => {
        loadUsers();
      });
      onPullDownRefresh(async () => {
        try {
          await loadUsers(true);
        } catch (e) {
          formatAppLog("error", "at pagesE/admin/users.vue:122", "刷新失败", e);
        } finally {
          uni.stopPullDownRefresh();
        }
      });
      async function loadUsers(reset = false) {
        if (reset) {
          page.value = 1;
          list.value = [];
        }
        loading.value = true;
        try {
          const params = {
            page: page.value,
            size: 10
          };
          if (keyword.value) {
            params.keyword = keyword.value;
          }
          if (currentRole.value) {
            params.role = currentRole.value;
          }
          const res = await getAdminUsers(params);
          if (reset || page.value === 1) {
            list.value = res.list || [];
          } else {
            list.value = [...list.value, ...res.list || []];
          }
          totalPages.value = res.totalPages || 1;
        } catch (e) {
          formatAppLog("error", "at pagesE/admin/users.vue:157", "获取用户列表失败", e);
        } finally {
          loading.value = false;
        }
      }
      function handleSearch() {
        loadUsers(true);
      }
      function switchRole(role) {
        currentRole.value = role;
        loadUsers(true);
      }
      function loadMore() {
        if (page.value < totalPages.value && !loading.value) {
          page.value++;
          loadUsers();
        }
      }
      function formatTime(time) {
        if (!time)
          return "-";
        return time.substring(0, 10);
      }
      async function handleToggleRole(user) {
        var _a2;
        const roleOptions = roleTabs.filter((t) => t.value && t.value !== user.role).map((t) => t.label);
        const modalRes = await new Promise((resolve) => {
          uni.showActionSheet({
            itemList: roleOptions,
            success: resolve,
            fail: resolve
          });
        });
        if (modalRes.errMsg !== "showActionSheet:ok")
          return;
        const selectedLabel = roleOptions[modalRes.tapIndex];
        const selectedRole = (_a2 = roleTabs.find((t) => t.label === selectedLabel)) == null ? void 0 : _a2.value;
        if (!selectedRole)
          return;
        const confirmRes = await new Promise((resolve) => {
          uni.showModal({
            title: "变更角色",
            content: `确定将用户「${user.nickname || user.username}」的角色变更为「${selectedLabel}」吗？`,
            confirmColor: "#E1251B",
            success: resolve
          });
        });
        if (!confirmRes.confirm)
          return;
        try {
          await updateUserStatus(user.id, selectedRole);
          uni.showToast({ title: "角色已变更", icon: "success" });
          loadUsers(true);
        } catch (e) {
          formatAppLog("error", "at pagesE/admin/users.vue:233", "变更角色失败", e);
          uni.showToast({ title: "变更失败", icon: "none" });
        }
      }
      const __returned__ = { keyword, currentRole, list, loading, page, totalPages, roleTabs, roleMap, loadUsers, handleSearch, switchRole, loadMore, formatTime, handleToggleRole, MyNavBar, MyLoading, MyEmpty, SearchBar };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
    return vue.openBlock(), vue.createElementBlock("view", { class: "admin-users-page" }, [
      vue.createVNode($setup["MyNavBar"], { title: "用户管理" }),
      vue.createElementVNode("view", { class: "filter-section" }, [
        vue.createElementVNode("view", { class: "search-row" }, [
          vue.createVNode($setup["SearchBar"], {
            modelValue: $setup.keyword,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => $setup.keyword = $event),
            placeholder: "搜索用户昵称/手机",
            onSearch: $setup.handleSearch
          }, null, 8, ["modelValue"])
        ]),
        vue.createElementVNode("scroll-view", {
          "scroll-x": "",
          class: "role-scroll"
        }, [
          vue.createElementVNode("view", { class: "role-list" }, [
            (vue.openBlock(), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($setup.roleTabs, (tab) => {
                return vue.createElementVNode("view", {
                  key: tab.value,
                  class: vue.normalizeClass(["role-tag", { active: $setup.currentRole === tab.value }]),
                  onClick: ($event) => $setup.switchRole(tab.value)
                }, [
                  vue.createElementVNode(
                    "text",
                    { class: "role-tag-text" },
                    vue.toDisplayString(tab.label),
                    1
                    /* TEXT */
                  )
                ], 10, ["onClick"]);
              }),
              64
              /* STABLE_FRAGMENT */
            ))
          ])
        ])
      ]),
      vue.createElementVNode(
        "scroll-view",
        {
          "scroll-y": "",
          class: "user-scroll",
          onScrolltolower: $setup.loadMore
        },
        [
          $setup.loading && $setup.list.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 0,
            class: "state-box"
          }, [
            vue.createVNode($setup["MyLoading"], { text: "加载用户中..." })
          ])) : !$setup.loading && $setup.list.length === 0 ? (vue.openBlock(), vue.createElementBlock("view", {
            key: 1,
            class: "state-box"
          }, [
            vue.createVNode($setup["MyEmpty"], { text: "暂无用户数据" })
          ])) : (vue.openBlock(), vue.createElementBlock("view", {
            key: 2,
            class: "user-list"
          }, [
            (vue.openBlock(true), vue.createElementBlock(
              vue.Fragment,
              null,
              vue.renderList($setup.list, (user) => {
                return vue.openBlock(), vue.createElementBlock("view", {
                  key: user.id,
                  class: "user-card"
                }, [
                  vue.createElementVNode("view", { class: "card-avatar" }, [
                    vue.createElementVNode("image", {
                      class: "avatar-img",
                      src: user.avatar || "/static/images/default-avatar.png",
                      mode: "aspectFill"
                    }, null, 8, ["src"])
                  ]),
                  vue.createElementVNode("view", { class: "card-info" }, [
                    vue.createElementVNode("view", { class: "info-top" }, [
                      vue.createElementVNode(
                        "text",
                        { class: "nickname ellipsis" },
                        vue.toDisplayString(user.nickname || user.username),
                        1
                        /* TEXT */
                      ),
                      vue.createElementVNode(
                        "view",
                        {
                          class: vue.normalizeClass(["role-badge", "role-" + user.role])
                        },
                        [
                          vue.createElementVNode(
                            "text",
                            { class: "role-badge-text" },
                            vue.toDisplayString($setup.roleMap[user.role] || user.role),
                            1
                            /* TEXT */
                          )
                        ],
                        2
                        /* CLASS */
                      )
                    ]),
                    vue.createElementVNode("view", { class: "info-mid" }, [
                      vue.createElementVNode(
                        "text",
                        { class: "phone-text" },
                        vue.toDisplayString(user.phone || "未绑定手机"),
                        1
                        /* TEXT */
                      )
                    ]),
                    vue.createElementVNode("view", { class: "info-bottom" }, [
                      vue.createElementVNode(
                        "text",
                        { class: "time-text" },
                        "注册时间: " + vue.toDisplayString($setup.formatTime(user.createTime)),
                        1
                        /* TEXT */
                      )
                    ])
                  ]),
                  vue.createElementVNode("view", {
                    class: "card-action",
                    onClick: ($event) => $setup.handleToggleRole(user)
                  }, [
                    vue.createElementVNode("view", { class: "toggle-btn" }, [
                      vue.createElementVNode("text", { class: "toggle-text" }, "变更角色")
                    ])
                  ], 8, ["onClick"])
                ]);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ]))
        ],
        32
        /* NEED_HYDRATION */
      )
    ]);
  }
  const PagesEAdminUsers = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["render", _sfc_render], ["__scopeId", "data-v-ec0117f8"], ["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/pagesE/admin/users.vue"]]);
  __definePage("pages/home/home", PagesHomeHome);
  __definePage("pages/category/category", PagesCategoryCategory);
  __definePage("pages/cart/cart", PagesCartCart);
  __definePage("pages/user/user", PagesUserUser);
  __definePage("pages/login/login", PagesLoginLogin);
  __definePage("pages/register/register", PagesRegisterRegister);
  __definePage("pagesA/product/list", PagesAProductList);
  __definePage("pagesA/product/detail", PagesAProductDetail);
  __definePage("pagesA/product/search", PagesAProductSearch);
  __definePage("pagesB/order/confirm", PagesBOrderConfirm);
  __definePage("pagesB/order/pay", PagesBOrderPay);
  __definePage("pagesB/order/list", PagesBOrderList);
  __definePage("pagesB/order/detail", PagesBOrderDetail);
  __definePage("pagesC/user/address/list", PagesCUserAddressList);
  __definePage("pagesC/user/profile", PagesCUserProfile);
  __definePage("pagesC/user/coupon/list", PagesCUserCouponList);
  __definePage("pagesD/seller/index", PagesDSellerIndex);
  __definePage("pagesD/seller/shop", PagesDSellerShop);
  __definePage("pagesD/seller/product-list", PagesDSellerProductList);
  __definePage("pagesD/seller/product-edit", PagesDSellerProductEdit);
  __definePage("pagesD/seller/orders", PagesDSellerOrders);
  __definePage("pagesD/seller/promotions", PagesDSellerPromotions);
  __definePage("pagesD/seller/finance", PagesDSellerFinance);
  __definePage("pagesE/admin/index", PagesEAdminIndex);
  __definePage("pagesE/admin/products", PagesEAdminProducts);
  __definePage("pagesE/admin/orders", PagesEAdminOrders);
  __definePage("pagesE/admin/users", PagesEAdminUsers);
  const _sfc_main = /* @__PURE__ */ vue.defineComponent({
    __name: "App",
    setup(__props, { expose: __expose }) {
      __expose();
      onLaunch(() => {
        formatAppLog("log", "at App.vue:7", "App Launch");
        const userStore = useUserStore();
        userStore.initFromStorage();
        const cartStore = useCartStore();
        cartStore.initFromStorage();
      });
      onShow(() => {
        formatAppLog("log", "at App.vue:17", "App Show");
      });
      onHide(() => {
        formatAppLog("log", "at App.vue:21", "App Hide");
      });
      const __returned__ = { get onLaunch() {
        return onLaunch;
      }, get onShow() {
        return onShow;
      }, get onHide() {
        return onHide;
      }, get useUserStore() {
        return useUserStore;
      }, get useCartStore() {
        return useCartStore;
      } };
      Object.defineProperty(__returned__, "__isScriptSetup", { enumerable: false, value: true });
      return __returned__;
    }
  });
  const App = /* @__PURE__ */ _export_sfc(_sfc_main, [["__file", "C:/Users/29664/Desktop/shopper-main/mobile-app/src/App.vue"]]);
  const mockUsers$1 = [
    {
      id: 1,
      username: "zhangsan",
      password: "123456",
      nickname: "张三",
      phone: "13800138000",
      role: "user",
      avatar: "/static/images/avatar-default.png",
      balance: 1e5,
      createTime: "2025-01-15 10:00:00"
    },
    {
      id: 2,
      username: "lisi",
      password: "123456",
      nickname: "李四",
      phone: "13800138001",
      role: "user",
      avatar: "/static/images/avatar-default.png",
      balance: 5e4,
      createTime: "2025-02-20 14:30:00"
    },
    {
      id: 3,
      username: "seller01",
      password: "seller123",
      nickname: "商家一号",
      phone: "13800138002",
      role: "seller",
      avatar: "/static/images/avatar-default.png",
      shopName: "优品数码旗舰店",
      createTime: "2024-12-01 09:00:00"
    },
    {
      id: 4,
      username: "seller02",
      password: "seller123",
      nickname: "商家二号",
      phone: "13800138003",
      role: "seller",
      avatar: "/static/images/avatar-default.png",
      shopName: "潮流服饰专营店",
      createTime: "2025-01-10 11:00:00"
    },
    {
      id: 5,
      username: "admin",
      password: "admin123",
      nickname: "管理员",
      phone: "13800138004",
      role: "admin",
      avatar: "/static/images/avatar-default.png",
      createTime: "2024-11-01 08:00:00"
    }
  ];
  function findUser(username) {
    return mockUsers$1.find((u) => u.username === username);
  }
  function generateToken(userId) {
    return `mock_token_${userId}_${Date.now()}`;
  }
  function buildLoginResponse(user) {
    const { password: _pwd, ...userInfo } = user;
    return {
      code: 200,
      msg: "登录成功",
      data: {
        token: generateToken(user.id),
        user: userInfo
      }
    };
  }
  function mockUser() {
    const originalRequest = uni.request;
    uni.request = function(options) {
      var _a2, _b2, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m;
      const url = options.url || "";
      if (url.includes("/user/login") || url.includes("/auth/login") || url.includes("/seller/login") || url.includes("/admin/login")) {
        const body = options.data || {};
        const username = body.username;
        const password = body.password;
        const requestedRole = body.role;
        const user = findUser(username);
        if (!user || user.password !== password) {
          return (_a2 = options.success) == null ? void 0 : _a2.call(options, {
            statusCode: 200,
            data: { code: 401, msg: "用户名或密码错误", data: null }
          });
        }
        const loginRole = requestedRole && ["user", "seller", "admin"].includes(requestedRole) ? requestedRole : user.role;
        const loginUser = loginRole !== user.role ? { ...user, role: loginRole } : user;
        formatAppLog("log", "at mock/user.ts:129", `[Mock] 用户登录: ${loginUser.nickname} (${loginUser.role})`);
        return (_b2 = options.success) == null ? void 0 : _b2.call(options, {
          statusCode: 200,
          data: buildLoginResponse(loginUser)
        });
      }
      if (url.includes("/user/register")) {
        const body = options.data || {};
        const { username, password, nickname } = body;
        if (!username || !password) {
          return (_c = options.success) == null ? void 0 : _c.call(options, {
            statusCode: 200,
            data: { code: 400, msg: "用户名和密码不能为空", data: null }
          });
        }
        if (findUser(username)) {
          return (_d = options.success) == null ? void 0 : _d.call(options, {
            statusCode: 200,
            data: { code: 400, msg: "用户名已存在", data: null }
          });
        }
        const newUser = {
          id: mockUsers$1.length + 1,
          username,
          password,
          nickname: nickname || username,
          phone: "",
          role: "user",
          avatar: "/static/images/avatar-default.png",
          createTime: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").slice(0, 19)
        };
        mockUsers$1.push(newUser);
        formatAppLog("log", "at mock/user.ts:167", `[Mock] 用户注册: ${newUser.nickname}`);
        return (_e = options.success) == null ? void 0 : _e.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "注册成功", data: null }
        });
      }
      const isGetProfile = url.includes("/user/info") || url.includes("/user/current") || url.includes("/user/profile") && (options.method || "GET").toUpperCase() !== "POST";
      if (isGetProfile) {
        const token = ((_f = options.header) == null ? void 0 : _f.Authorization) || ((_g = options.header) == null ? void 0 : _g.authorization) || "";
        const match = token.match(/mock_token_(\d+)/);
        if (match) {
          const user = mockUsers$1.find((u) => u.id === Number(match[1]));
          if (user) {
            const { password: _pwd, ...userInfo } = user;
            return (_h = options.success) == null ? void 0 : _h.call(options, {
              statusCode: 200,
              data: { code: 200, msg: "ok", data: userInfo }
            });
          }
        }
        return (_i = options.success) == null ? void 0 : _i.call(options, {
          statusCode: 200,
          data: { code: 401, msg: "未登录", data: null }
        });
      }
      if (url.includes("/user/profile") && (options.method || "GET").toUpperCase() === "POST") {
        const token = ((_j = options.header) == null ? void 0 : _j.Authorization) || ((_k = options.header) == null ? void 0 : _k.authorization) || "";
        const match = token.match(/mock_token_(\d+)/);
        if (match) {
          const user = mockUsers$1.find((u) => u.id === Number(match[1]));
          if (user) {
            const body = options.data || {};
            if (body.nickname !== void 0)
              user.nickname = body.nickname;
            if (body.phone !== void 0)
              user.phone = body.phone;
            if (body.avatar !== void 0)
              user.avatar = body.avatar;
            const { password: _pwd, ...userInfo } = user;
            formatAppLog("log", "at mock/user.ts:209", `[Mock] 更新用户资料: ${user.nickname}`);
            return (_l = options.success) == null ? void 0 : _l.call(options, {
              statusCode: 200,
              data: { code: 200, msg: "ok", data: userInfo }
            });
          }
        }
        return (_m = options.success) == null ? void 0 : _m.call(options, {
          statusCode: 200,
          data: { code: 401, msg: "未登录", data: null }
        });
      }
      return originalRequest.call(uni, options);
    };
  }
  const CAT_PHONE = 1;
  const CAT_COMPUTER = 2;
  const CAT_CLOTHING = 3;
  const CAT_SHOES = 4;
  const CAT_HOME = 5;
  const CAT_FOOD = 6;
  const CAT_BEAUTY = 7;
  const CAT_SPORTS = 8;
  const IMG$2 = (id) => `https://picsum.photos/seed/prod${id}/200/200`;
  function makeSkus(productId, basePrice, baseStock, specs) {
    return specs.map((spec, i) => ({
      id: productId * 100 + i + 1,
      productId,
      spec,
      price: basePrice + i * 200,
      originalPrice: basePrice + i * 200 + 300,
      stock: baseStock - i * 10,
      sold: Math.floor(Math.random() * 500) + 50,
      image: IMG$2(productId),
      skuCode: `SKU-${productId}-${String(i + 1).padStart(3, "0")}`
    }));
  }
  const mockProducts = [
    {
      id: 1001,
      name: "iPhone 15 Pro Max 256GB",
      brand: "Apple",
      categoryId: CAT_PHONE,
      sellerId: 3,
      mainImage: IMG$2(1001),
      images: [IMG$2(1001), IMG$2(1002)],
      tags: ["新品", "热卖"],
      sales: 12860,
      rating: 4.9,
      isHot: true,
      isNew: true,
      status: 1,
      price: 9999,
      originalPrice: 10999,
      totalStock: 200,
      description: "钛金属设计，A17 Pro 芯片，4800 万像素主摄",
      createTime: "2025-06-01 10:00:00"
    },
    {
      id: 1002,
      name: "华为 Mate 60 Pro 512GB",
      brand: "华为",
      categoryId: CAT_PHONE,
      sellerId: 3,
      mainImage: IMG$2(1002),
      images: [IMG$2(1002)],
      tags: ["热卖", "国产"],
      sales: 9520,
      rating: 4.8,
      isHot: true,
      status: 1,
      price: 7999,
      originalPrice: 8499,
      totalStock: 150,
      description: "麒麟 9000S 芯片，卫星通信功能",
      createTime: "2025-05-15 10:00:00"
    },
    {
      id: 1003,
      name: "小米 14 Ultra 16GB+512GB",
      brand: "小米",
      categoryId: CAT_PHONE,
      sellerId: 3,
      mainImage: IMG$2(1003),
      images: [IMG$2(1003)],
      tags: ["新品", "影像旗舰"],
      sales: 6340,
      rating: 4.7,
      isNew: true,
      status: 1,
      price: 5999,
      originalPrice: 6499,
      totalStock: 300,
      description: "徕卡光学镜头，骁龙 8 Gen3",
      createTime: "2025-07-01 10:00:00"
    },
    {
      id: 1004,
      name: "OPPO Find X7 Ultra",
      brand: "OPPO",
      categoryId: CAT_PHONE,
      sellerId: 3,
      mainImage: IMG$2(1004),
      images: [IMG$2(1004)],
      tags: ["影像"],
      sales: 3200,
      rating: 4.6,
      status: 1,
      price: 5299,
      originalPrice: 5999,
      totalStock: 180,
      description: "双潜望长焦，哈苏影像系统",
      createTime: "2025-04-20 10:00:00"
    },
    {
      id: 2001,
      name: "MacBook Pro 14 英寸 M3 Pro",
      brand: "Apple",
      categoryId: CAT_COMPUTER,
      sellerId: 3,
      mainImage: IMG$2(2001),
      images: [IMG$2(2001)],
      tags: ["办公", "高性能"],
      sales: 5600,
      rating: 4.9,
      isHot: true,
      status: 1,
      price: 16999,
      originalPrice: 17999,
      totalStock: 100,
      description: "M3 Pro 芯片，18GB 内存，512GB 存储",
      createTime: "2025-03-10 10:00:00"
    },
    {
      id: 2002,
      name: "联想拯救者 Y9000P 2025",
      brand: "联想",
      categoryId: CAT_COMPUTER,
      sellerId: 3,
      mainImage: IMG$2(2002),
      images: [IMG$2(2002)],
      tags: ["游戏本", "热卖"],
      sales: 8900,
      rating: 4.7,
      isHot: true,
      status: 1,
      price: 8999,
      originalPrice: 9999,
      totalStock: 250,
      description: "i9-14900HX，RTX 4070，16GB DDR5",
      createTime: "2025-04-05 10:00:00"
    },
    {
      id: 2003,
      name: "华为 MateBook X Pro 2025",
      brand: "华为",
      categoryId: CAT_COMPUTER,
      sellerId: 3,
      mainImage: IMG$2(2003),
      images: [IMG$2(2003)],
      tags: ["轻薄本", "办公"],
      sales: 4200,
      rating: 4.8,
      status: 1,
      price: 11999,
      originalPrice: 12999,
      totalStock: 120,
      description: "酷睿 Ultra 9，32GB，1TB，3.1K OLED 触控屏",
      createTime: "2025-05-20 10:00:00"
    },
    {
      id: 3001,
      name: "经典商务休闲夹克",
      brand: "优衣库",
      categoryId: CAT_CLOTHING,
      sellerId: 4,
      mainImage: IMG$2(3001),
      images: [IMG$2(3001), IMG$2(3002)],
      tags: ["新品", "春装"],
      sales: 2300,
      rating: 4.5,
      isNew: true,
      status: 1,
      price: 299,
      originalPrice: 499,
      totalStock: 500,
      description: "轻薄透气，商务休闲两相宜",
      createTime: "2025-07-10 10:00:00"
    },
    {
      id: 3002,
      name: "纯棉圆领T恤（3件装）",
      brand: "优衣库",
      categoryId: CAT_CLOTHING,
      sellerId: 4,
      mainImage: IMG$2(3002),
      images: [IMG$2(3002)],
      tags: ["基础款", "热卖"],
      sales: 15600,
      rating: 4.6,
      isHot: true,
      status: 1,
      price: 129,
      originalPrice: 199,
      totalStock: 2e3,
      description: "100% 纯棉面料，亲肤舒适",
      createTime: "2025-02-01 10:00:00"
    },
    {
      id: 3003,
      name: "修身牛仔裤 深蓝色",
      brand: "海澜之家",
      categoryId: CAT_CLOTHING,
      sellerId: 4,
      mainImage: IMG$2(3003),
      images: [IMG$2(3003)],
      tags: ["经典款"],
      sales: 8700,
      rating: 4.4,
      status: 1,
      price: 199,
      originalPrice: 359,
      totalStock: 800,
      description: "弹力面料，修身不紧绷",
      createTime: "2025-03-15 10:00:00"
    },
    {
      id: 4001,
      name: "Air Jordan 1 复古高帮运动鞋",
      brand: "Nike",
      categoryId: CAT_SHOES,
      sellerId: 4,
      mainImage: IMG$2(4001),
      images: [IMG$2(4001)],
      tags: ["经典", "潮流"],
      sales: 7800,
      rating: 4.8,
      isHot: true,
      status: 1,
      price: 1299,
      originalPrice: 1599,
      totalStock: 300,
      description: "经典配色，皮质鞋面",
      createTime: "2025-01-20 10:00:00"
    },
    {
      id: 4002,
      name: "Ultra Boost 跑步鞋",
      brand: "Adidas",
      categoryId: CAT_SHOES,
      sellerId: 4,
      mainImage: IMG$2(4002),
      images: [IMG$2(4002)],
      tags: ["跑步", "运动"],
      sales: 5400,
      rating: 4.7,
      status: 1,
      price: 899,
      originalPrice: 1199,
      totalStock: 400,
      description: "Boost 缓震科技，Primeknit 鞋面",
      createTime: "2025-03-01 10:00:00"
    },
    {
      id: 5001,
      name: "智能扫地机器人 S10 Pro",
      brand: "石头科技",
      categoryId: CAT_HOME,
      sellerId: 3,
      mainImage: IMG$2(5001),
      images: [IMG$2(5001)],
      tags: ["智能家居", "新品"],
      sales: 4100,
      rating: 4.6,
      isNew: true,
      status: 1,
      price: 3299,
      originalPrice: 3999,
      totalStock: 200,
      description: "LDS 激光导航，自动集尘，5000Pa 大吸力",
      createTime: "2025-06-15 10:00:00"
    },
    {
      id: 5002,
      name: "北欧风实木餐桌（1.6m）",
      brand: "源氏木语",
      categoryId: CAT_HOME,
      sellerId: 3,
      mainImage: IMG$2(5002),
      images: [IMG$2(5002)],
      tags: ["实木", "北欧"],
      sales: 1200,
      rating: 4.5,
      status: 1,
      price: 2599,
      originalPrice: 3299,
      totalStock: 60,
      description: "北美白橡木，环保水性漆",
      createTime: "2025-04-10 10:00:00"
    },
    {
      id: 5003,
      name: "乳胶枕头（一对装）",
      brand: "邓禄普",
      categoryId: CAT_HOME,
      sellerId: 3,
      mainImage: IMG$2(5003),
      images: [IMG$2(5003)],
      tags: ["睡眠", "热卖"],
      sales: 9800,
      rating: 4.7,
      isHot: true,
      status: 1,
      price: 299,
      originalPrice: 499,
      totalStock: 1e3,
      description: "天然乳胶，抗菌防螨",
      createTime: "2025-02-15 10:00:00"
    },
    {
      id: 6001,
      name: "三只松鼠坚果礼盒 1580g",
      brand: "三只松鼠",
      categoryId: CAT_FOOD,
      sellerId: 3,
      mainImage: IMG$2(6001),
      images: [IMG$2(6001)],
      tags: ["零食", "礼盒"],
      sales: 21e3,
      rating: 4.5,
      isHot: true,
      status: 1,
      price: 99,
      originalPrice: 168,
      totalStock: 5e3,
      description: "混合坚果，6 袋装，送礼佳选",
      createTime: "2025-01-05 10:00:00"
    },
    {
      id: 6002,
      name: "有机绿茶 250g 特级",
      brand: "卢正浩",
      categoryId: CAT_FOOD,
      sellerId: 3,
      mainImage: IMG$2(6002),
      images: [IMG$2(6002)],
      tags: ["茶叶", "有机"],
      sales: 3400,
      rating: 4.8,
      status: 1,
      price: 128,
      originalPrice: 198,
      totalStock: 600,
      description: "明前春茶，杭州产区",
      createTime: "2025-04-01 10:00:00"
    },
    {
      id: 7001,
      name: "兰蔻小黑瓶精华液 50ml",
      brand: "兰蔻",
      categoryId: CAT_BEAUTY,
      sellerId: 3,
      mainImage: IMG$2(7001),
      images: [IMG$2(7001)],
      tags: ["精华", "大牌"],
      sales: 11200,
      rating: 4.8,
      isHot: true,
      status: 1,
      price: 780,
      originalPrice: 950,
      totalStock: 350,
      description: "第二代小黑瓶，修护肌底",
      createTime: "2025-05-10 10:00:00"
    },
    {
      id: 7002,
      name: "迪奥烈艳蓝金唇膏 #999",
      brand: "迪奥",
      categoryId: CAT_BEAUTY,
      sellerId: 3,
      mainImage: IMG$2(7002),
      images: [IMG$2(7002)],
      tags: ["口红", "经典色号"],
      sales: 18500,
      rating: 4.9,
      isHot: true,
      isNew: true,
      status: 1,
      price: 350,
      originalPrice: 390,
      totalStock: 800,
      description: "正红经典色，丝绒质地",
      createTime: "2025-06-20 10:00:00"
    },
    {
      id: 8001,
      name: "智能运动手表 GT 5 Pro",
      brand: "华为",
      categoryId: CAT_SPORTS,
      sellerId: 3,
      mainImage: IMG$2(8001),
      images: [IMG$2(8001)],
      tags: ["智能手表", "运动"],
      sales: 7600,
      rating: 4.7,
      isHot: true,
      status: 1,
      price: 1488,
      originalPrice: 1788,
      totalStock: 400,
      description: "双频五星定位，100+ 运动模式",
      createTime: "2025-03-20 10:00:00"
    },
    {
      id: 8002,
      name: "专业瑜伽垫 6mm TPE",
      brand: "迪卡侬",
      categoryId: CAT_SPORTS,
      sellerId: 4,
      mainImage: IMG$2(8002),
      images: [IMG$2(8002)],
      tags: ["瑜伽", "环保"],
      sales: 6300,
      rating: 4.5,
      status: 1,
      price: 129,
      originalPrice: 199,
      totalStock: 1200,
      description: "TPE 环保材质，双面防滑",
      createTime: "2025-04-15 10:00:00"
    }
  ];
  mockProducts.forEach((p) => {
    const basePrice = p.price || 0;
    const stock = p.totalStock || 100;
    let specs = [];
    if (p.categoryId === CAT_PHONE || p.categoryId === CAT_COMPUTER) {
      specs = ["标准版", "高配版", "顶配版"];
    } else if (p.categoryId === CAT_CLOTHING || p.categoryId === CAT_SHOES) {
      specs = ["S", "M", "L", "XL"];
    } else {
      specs = ["默认规格"];
    }
    p.skus = makeSkus(p.id, basePrice, stock, specs);
  });
  function getProductPath(url) {
    const match = url.match(/\/api\/product(.*)/);
    return match ? match[1] : "";
  }
  function parseParams$1(data) {
    if (!data)
      return {};
    if (typeof data === "string") {
      const params = {};
      data.split("&").forEach((pair) => {
        const [key, val] = pair.split("=");
        if (key)
          params[decodeURIComponent(key)] = val ? decodeURIComponent(val) : "";
      });
      return params;
    }
    return data;
  }
  function mockProduct() {
    const originalRequest = uni.request;
    uni.request = function(options) {
      var _a2, _b2, _c, _d, _e, _f, _g, _h, _i;
      const url = options.url || "";
      if (!url.includes("/api/product")) {
        return originalRequest.call(uni, options);
      }
      const productPath = getProductPath(url);
      const params = parseParams$1(options.data);
      if (productPath === "/list" || productPath === "") {
        let filtered = [...mockProducts].filter((p) => p.status === 1);
        if (params.categoryId) {
          filtered = filtered.filter((p) => p.categoryId === Number(params.categoryId));
        }
        if (params.keyword) {
          const kw = params.keyword.toLowerCase();
          filtered = filtered.filter(
            (p) => p.name.toLowerCase().includes(kw) || p.brand && p.brand.toLowerCase().includes(kw) || p.tags && p.tags.some((t) => t.toLowerCase().includes(kw))
          );
        }
        if (params.sort === "sales") {
          filtered.sort((a, b) => (b.sales || 0) - (a.sales || 0));
        } else if (params.sort === "price_asc") {
          filtered.sort((a, b) => (a.price || 0) - (b.price || 0));
        } else if (params.sort === "price_desc") {
          filtered.sort((a, b) => (b.price || 0) - (a.price || 0));
        }
        const pageNum = params.page || 1;
        const pageSize2 = params.size || 10;
        const start = (pageNum - 1) * pageSize2;
        const list = filtered.slice(start, start + pageSize2);
        formatAppLog("log", "at mock/product.ts:278", `[Mock] 商品列表: 路径=${productPath}, 第${pageNum}页, 共${filtered.length}条`);
        return (_a2 = options.success) == null ? void 0 : _a2.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: list }
        });
      }
      if (productPath === "/hot") {
        const hot = mockProducts.filter((p) => p.isHot && p.status === 1);
        formatAppLog("log", "at mock/product.ts:288", `[Mock] 热门商品: ${hot.length} 条`);
        return (_b2 = options.success) == null ? void 0 : _b2.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: hot }
        });
      }
      if (productPath === "/new") {
        const newItems = mockProducts.filter((p) => p.isNew && p.status === 1);
        formatAppLog("log", "at mock/product.ts:298", `[Mock] 新品推荐: ${newItems.length} 条`);
        return (_c = options.success) == null ? void 0 : _c.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: newItems }
        });
      }
      if (productPath === "/seckill") {
        const seckill = mockProducts.filter((p) => p.isSeckill && p.status === 1);
        formatAppLog("log", "at mock/product.ts:308", `[Mock] 秒杀商品: ${seckill.length} 条`);
        return (_d = options.success) == null ? void 0 : _d.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: seckill }
        });
      }
      if (productPath === "/search") {
        const kw = (params.keyword || "").toLowerCase();
        const results = mockProducts.filter(
          (p) => p.status === 1 && (p.name.toLowerCase().includes(kw) || p.brand && p.brand.toLowerCase().includes(kw) || p.tags && p.tags.some((t) => t.toLowerCase().includes(kw)))
        );
        formatAppLog("log", "at mock/product.ts:325", `[Mock] 搜索 "${params.keyword}": ${results.length} 条`);
        return (_e = options.success) == null ? void 0 : _e.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: results }
        });
      }
      const detailMatch = productPath.match(/^\/(\d+)$/);
      if (detailMatch) {
        const id = Number(detailMatch[1]);
        const product = mockProducts.find((p) => p.id === id);
        if (product) {
          const skus = product.skus || [];
          formatAppLog("log", "at mock/product.ts:342", `[Mock] 商品详情: ${product.name}, ${skus.length} 个 SKU`);
          return (_f = options.success) == null ? void 0 : _f.call(options, {
            statusCode: 200,
            data: { code: 200, msg: "ok", data: { product, skus, reviews: [] } }
          });
        }
        return (_g = options.success) == null ? void 0 : _g.call(options, {
          statusCode: 200,
          data: { code: 404, msg: "商品已下架", data: null }
        });
      }
      const altDetailMatch = productPath.match(/^\/(?:detail|info)\/(\d+)$/);
      if (altDetailMatch) {
        const id = Number(altDetailMatch[1]);
        const product = mockProducts.find((p) => p.id === id);
        if (product) {
          const skus = product.skus || [];
          return (_h = options.success) == null ? void 0 : _h.call(options, {
            statusCode: 200,
            data: { code: 200, msg: "ok", data: { product, skus, reviews: [] } }
          });
        }
        return (_i = options.success) == null ? void 0 : _i.call(options, {
          statusCode: 200,
          data: { code: 404, msg: "商品已下架", data: null }
        });
      }
      formatAppLog("log", "at mock/product.ts:374", `[Mock] 商品接口未拦截: ${url}`);
      return originalRequest.call(uni, options);
    };
  }
  const mockCoupons$1 = [
    {
      id: 101,
      name: "新人专享满减券",
      type: 1,
      value: 30,
      minAmount: 100,
      sellerId: null,
      status: 1,
      startTime: "2025-01-01 00:00:00",
      endTime: "2026-12-31 23:59:59"
    },
    {
      id: 102,
      name: "数码品类折扣券",
      type: 2,
      value: 85,
      minAmount: 200,
      sellerId: null,
      status: 1,
      startTime: "2025-01-01 00:00:00",
      endTime: "2026-12-31 23:59:59"
    },
    {
      id: 103,
      name: "全品类满500减80",
      type: 1,
      value: 80,
      minAmount: 500,
      sellerId: null,
      status: 1,
      startTime: "2025-01-01 00:00:00",
      endTime: "2026-12-31 23:59:59"
    },
    {
      id: 104,
      name: "服饰专享满200减50",
      type: 1,
      value: 50,
      minAmount: 200,
      sellerId: 4,
      status: 1,
      startTime: "2025-01-01 00:00:00",
      endTime: "2026-12-31 23:59:59"
    }
  ];
  const claimedCouponIds = /* @__PURE__ */ new Set();
  function mockPromotion() {
    const originalRequest = uni.request;
    uni.request = function(options) {
      var _a2, _b2, _c, _d;
      const url = options.url || "";
      if (url.includes("/promotion/coupons") && !url.includes("/coupon/claim")) {
        formatAppLog("log", "at mock/product.ts:414", `[Mock] 优惠券列表: ${mockCoupons$1.length} 张可用`);
        return (_a2 = options.success) == null ? void 0 : _a2.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: mockCoupons$1 }
        });
      }
      if (url.includes("/promotion/coupon/claim")) {
        const body = options.data || {};
        const couponId = body.couponId;
        if (!couponId) {
          return (_b2 = options.success) == null ? void 0 : _b2.call(options, {
            statusCode: 200,
            data: { code: 400, msg: "缺少优惠券ID", data: null }
          });
        }
        if (claimedCouponIds.has(couponId)) {
          return (_c = options.success) == null ? void 0 : _c.call(options, {
            statusCode: 200,
            data: { code: 400, msg: "已领取过该优惠券", data: null }
          });
        }
        claimedCouponIds.add(couponId);
        formatAppLog("log", "at mock/product.ts:441", `[Mock] 领取优惠券: couponId=${couponId}`);
        return (_d = options.success) == null ? void 0 : _d.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: null }
        });
      }
      return originalRequest.call(uni, options);
    };
  }
  const IMG$1 = (id) => `https://picsum.photos/seed/prod${id}/200/200`;
  const STORAGE_KEY$2 = "mockOrders";
  function makeOrderItems(items) {
    return JSON.stringify(items);
  }
  const initialOrders = [
    // 待付款订单（商品 sellerId=3 → sellerId: 3）
    {
      id: 1,
      orderNo: "ORD202508010001",
      userId: 1,
      sellerId: 3,
      status: "pending_payment",
      totalAmount: 9999,
      payAmount: 9799,
      discountAmount: 200,
      paymentMethod: void 0,
      addressId: 1,
      consignee: "张三",
      phone: "13800138000",
      address: "广东省深圳市南山区科技园路 1 号",
      remark: "请尽快发货",
      items: makeOrderItems([
        {
          productId: 1001,
          productName: "iPhone 15 Pro Max 256GB",
          skuId: 1001001,
          spec: "标准版",
          price: 9999,
          quantity: 1,
          image: IMG$1(1001)
        }
      ]),
      createTime: "2025-08-01 10:30:00"
    },
    // 待发货订单（商品 sellerId=4 → sellerId: 4）
    {
      id: 2,
      orderNo: "ORD202507280002",
      userId: 1,
      sellerId: 4,
      status: "pending_ship",
      totalAmount: 1199,
      payAmount: 1099,
      discountAmount: 100,
      paymentMethod: "微信支付",
      addressId: 1,
      consignee: "张三",
      phone: "13800138000",
      address: "广东省深圳市南山区科技园路 1 号",
      items: makeOrderItems([
        {
          productId: 4001,
          productName: "Air Jordan 1 复古高帮运动鞋",
          skuId: 4001001,
          spec: "M",
          price: 899,
          quantity: 1,
          image: IMG$1(4001)
        },
        {
          productId: 3002,
          productName: "纯棉圆领T恤（3件装）",
          skuId: 3002001,
          spec: "L",
          price: 129,
          quantity: 2,
          image: IMG$1(3002)
        }
      ]),
      createTime: "2025-07-28 15:20:00",
      paymentTime: "2025-07-28 15:21:00"
    },
    // 待收货订单（商品 sellerId=3 → sellerId: 3）
    {
      id: 3,
      orderNo: "ORD202507200003",
      userId: 1,
      sellerId: 3,
      status: "pending_receipt",
      totalAmount: 3299,
      payAmount: 3299,
      paymentMethod: "支付宝",
      addressId: 2,
      consignee: "张三",
      phone: "13800138000",
      address: "广东省广州市天河区体育西路 88 号",
      items: makeOrderItems([
        {
          productId: 5001,
          productName: "智能扫地机器人 S10 Pro",
          skuId: 5001001,
          spec: "标准版",
          price: 3299,
          quantity: 1,
          image: IMG$1(5001)
        }
      ]),
      createTime: "2025-07-20 09:00:00",
      paymentTime: "2025-07-20 09:01:00",
      deliveryTime: "2025-07-21 14:00:00"
    },
    // 已完成订单（商品 sellerId=3 → sellerId: 3）
    {
      id: 4,
      orderNo: "ORD202507100004",
      userId: 1,
      sellerId: 3,
      status: "completed",
      totalAmount: 449,
      payAmount: 429,
      discountAmount: 20,
      paymentMethod: "微信支付",
      addressId: 1,
      consignee: "张三",
      phone: "13800138000",
      address: "广东省深圳市南山区科技园路 1 号",
      items: makeOrderItems([
        {
          productId: 7001,
          productName: "兰蔻小黑瓶精华液 50ml",
          skuId: 7001001,
          spec: "默认规格",
          price: 780,
          quantity: 1,
          image: IMG$1(7001)
        },
        {
          productId: 7002,
          productName: "迪奥烈艳蓝金唇膏 #999",
          skuId: 7002001,
          spec: "默认规格",
          price: 350,
          quantity: 1,
          image: IMG$1(7002)
        }
      ]),
      createTime: "2025-07-10 20:15:00",
      paymentTime: "2025-07-10 20:16:00",
      deliveryTime: "2025-07-11 10:00:00",
      confirmTime: "2025-07-15 18:00:00"
    },
    // 已取消订单（商品 sellerId=3 → sellerId: 3）
    {
      id: 5,
      orderNo: "ORD202507050005",
      userId: 1,
      sellerId: 3,
      status: "cancelled",
      totalAmount: 8999,
      payAmount: 8799,
      discountAmount: 200,
      paymentMethod: void 0,
      addressId: 1,
      consignee: "张三",
      phone: "13800138000",
      address: "广东省深圳市南山区科技园路 1 号",
      remark: "不想要了",
      items: makeOrderItems([
        {
          productId: 2002,
          productName: "联想拯救者 Y9000P 2025",
          skuId: 2002001,
          spec: "高配版",
          price: 9199,
          quantity: 1,
          image: IMG$1(2002)
        }
      ]),
      createTime: "2025-07-05 08:00:00"
    },
    // 用户 2 的订单（测试多用户场景）
    {
      id: 6,
      orderNo: "ORD202507300006",
      userId: 2,
      sellerId: 3,
      status: "pending_receipt",
      totalAmount: 2398,
      payAmount: 2398,
      paymentMethod: "微信支付",
      addressId: 3,
      consignee: "李四",
      phone: "13800138001",
      address: "北京市朝阳区三里屯路 10 号",
      items: makeOrderItems([
        {
          productId: 1002,
          productName: "华为 Mate 60 Pro 512GB",
          skuId: 1002001,
          spec: "标准版",
          price: 7999,
          quantity: 1,
          image: IMG$1(1002)
        }
      ]),
      createTime: "2025-07-30 11:00:00",
      paymentTime: "2025-07-30 11:01:00",
      deliveryTime: "2025-07-31 09:00:00"
    },
    // 更多待付款订单（商品 sellerId=3 → sellerId: 3）
    {
      id: 7,
      orderNo: "ORD202508020007",
      userId: 1,
      sellerId: 3,
      status: "pending_payment",
      totalAmount: 1580,
      payAmount: 1580,
      paymentMethod: void 0,
      addressId: 1,
      consignee: "张三",
      phone: "13800138000",
      address: "广东省深圳市南山区科技园路 1 号",
      items: makeOrderItems([
        {
          productId: 8001,
          productName: "智能运动手表 GT 5 Pro",
          skuId: 8001001,
          spec: "标准版",
          price: 1488,
          quantity: 1,
          image: IMG$1(8001)
        },
        {
          productId: 8002,
          productName: "专业瑜伽垫 6mm TPE",
          skuId: 8002001,
          spec: "默认规格",
          price: 129,
          quantity: 1,
          image: IMG$1(8002)
        }
      ]),
      createTime: "2025-08-02 16:45:00"
    }
  ];
  function loadOrders() {
    try {
      const stored = uni.getStorageSync(STORAGE_KEY$2);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
    }
    return [...initialOrders];
  }
  function saveOrders(orders) {
    try {
      uni.setStorageSync(STORAGE_KEY$2, JSON.stringify(orders));
    } catch (e) {
      formatAppLog("error", "at mock/order.ts:273", "[Mock] 保存订单数据失败", e);
    }
  }
  const mockOrders = loadOrders();
  function mockOrder() {
    const originalRequest = uni.request;
    uni.request = function(options) {
      var _a2, _b2, _c, _d, _e, _f, _g, _h, _i;
      const url = options.url || "";
      if (url.includes("/order/list") || url.includes("/order") && !url.includes("/order/") && options.method === "GET") {
        const params = options.data || {};
        const userId = params.userId || extractUserId$2(options.header);
        let filtered = [...mockOrders];
        if (userId) {
          filtered = filtered.filter((o) => o.userId === Number(userId));
        }
        if (params.status) {
          filtered = filtered.filter((o) => o.status === params.status);
        }
        const pageNum = params.page || 1;
        const pageSize2 = params.size || 10;
        const start = (pageNum - 1) * pageSize2;
        const end = start + pageSize2;
        const list = filtered.slice(start, end);
        formatAppLog("log", "at mock/order.ts:315", `[Mock] 订单列表: userId=${userId}, 共 ${filtered.length} 条`);
        return (_a2 = options.success) == null ? void 0 : _a2.call(options, {
          statusCode: 200,
          data: {
            code: 200,
            msg: "ok",
            data: list
          }
        });
      }
      if (url.includes("/order/detail/") || url.includes("/order/info/")) {
        const idMatch = url.match(/\/order\/(?:detail|info)\/(\d+)/);
        if (idMatch) {
          const id = Number(idMatch[1]);
          const order = mockOrders.find((o) => o.id === id);
          if (order) {
            return (_b2 = options.success) == null ? void 0 : _b2.call(options, {
              statusCode: 200,
              data: { code: 200, msg: "ok", data: order }
            });
          }
        }
        return (_c = options.success) == null ? void 0 : _c.call(options, {
          statusCode: 200,
          data: { code: 404, msg: "订单不存在", data: null }
        });
      }
      if (url.includes("/order/create") || url.includes("/order/add")) {
        const body = options.data || {};
        const newOrder = {
          id: mockOrders.length + 1,
          orderNo: `ORD${Date.now()}`,
          userId: body.userId || 1,
          status: "pending_payment",
          totalAmount: body.totalAmount || 0,
          payAmount: body.payAmount || body.totalAmount || 0,
          addressId: body.addressId,
          consignee: body.consignee || "张三",
          phone: body.phone || "13800138000",
          address: body.address || "广东省深圳市南山区科技园路 1 号",
          remark: body.remark || "",
          items: makeOrderItems(body.items || []),
          createTime: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").slice(0, 19)
        };
        mockOrders.push(newOrder);
        saveOrders(mockOrders);
        formatAppLog("log", "at mock/order.ts:365", `[Mock] 创建订单: ${newOrder.orderNo}`);
        return (_d = options.success) == null ? void 0 : _d.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "下单成功", data: newOrder }
        });
      }
      if (url.includes("/order/cancel/")) {
        const idMatch = url.match(/\/order\/cancel\/(\d+)/);
        if (idMatch) {
          const order = mockOrders.find((o) => o.id === Number(idMatch[1]));
          if (order && order.status === "pending_payment") {
            order.status = "cancelled";
            saveOrders(mockOrders);
            return (_e = options.success) == null ? void 0 : _e.call(options, {
              statusCode: 200,
              data: { code: 200, msg: "订单已取消", data: order }
            });
          }
        }
        return (_f = options.success) == null ? void 0 : _f.call(options, {
          statusCode: 200,
          data: { code: 400, msg: "订单状态不允许取消", data: null }
        });
      }
      if (url.includes("/order/confirm/")) {
        const idMatch = url.match(/\/order\/confirm\/(\d+)/);
        if (idMatch) {
          const order = mockOrders.find((o) => o.id === Number(idMatch[1]));
          if (order && order.status === "pending_receipt") {
            order.status = "completed";
            order.confirmTime = (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").slice(0, 19);
            saveOrders(mockOrders);
            formatAppLog("log", "at mock/order.ts:401", `[Mock] 订单 ${order.orderNo} 确认收货，状态更新为 completed`);
            return (_g = options.success) == null ? void 0 : _g.call(options, {
              statusCode: 200,
              data: { code: 200, msg: "确认收货成功", data: order }
            });
          }
        }
        return (_h = options.success) == null ? void 0 : _h.call(options, {
          statusCode: 200,
          data: { code: 400, msg: "订单状态不允许确认收货", data: null }
        });
      }
      if (url.includes("/payment/pay")) {
        const body = options.data || {};
        const orderId = body.orderId;
        formatAppLog("log", "at mock/order.ts:418", `[Mock] 支付: orderId=${orderId}, 金额 ${body.amount}`);
        if (orderId) {
          const order = mockOrders.find((o) => o.id === Number(orderId));
          if (order && order.status === "pending_payment") {
            order.status = "pending_ship";
            order.paymentTime = (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").slice(0, 19);
            order.paymentMethod = "余额支付";
            saveOrders(mockOrders);
            formatAppLog("log", "at mock/order.ts:428", `[Mock] 订单 ${order.orderNo} 状态更新为 pending_ship`);
          }
        }
        return (_i = options.success) == null ? void 0 : _i.call(options, {
          statusCode: 200,
          data: {
            code: 200,
            msg: "支付成功",
            data: { success: true, tradeNo: `PAY${Date.now()}` }
          }
        });
      }
      return originalRequest.call(uni, options);
    };
  }
  function extractUserId$2(header) {
    const token = (header == null ? void 0 : header.Authorization) || (header == null ? void 0 : header.authorization) || "";
    const match = token.match(/mock_token_(\d+)/);
    return match ? Number(match[1]) : null;
  }
  const IMG = (id) => `https://picsum.photos/seed/prod${id}/200/200`;
  const cartItems = [
    // 用户 1 的购物车
    {
      id: 1,
      userId: 1,
      productId: 1001,
      skuId: 1001001,
      productName: "iPhone 15 Pro Max 256GB",
      spec: "标准版",
      price: 9999,
      quantity: 1,
      image: IMG(1001),
      selected: true
    },
    {
      id: 2,
      userId: 1,
      productId: 3002,
      skuId: 3002001,
      productName: "纯棉圆领T恤（3件装）",
      spec: "L",
      price: 129,
      quantity: 3,
      image: IMG(3002),
      selected: true
    },
    {
      id: 3,
      userId: 1,
      productId: 6001,
      skuId: 6001001,
      productName: "三只松鼠坚果礼盒 1580g",
      spec: "默认规格",
      price: 99,
      quantity: 2,
      image: IMG(6001),
      selected: false
    },
    {
      id: 4,
      userId: 1,
      productId: 5003,
      skuId: 5003001,
      productName: "乳胶枕头（一对装）",
      spec: "默认规格",
      price: 299,
      quantity: 1,
      image: IMG(5003),
      selected: true
    },
    // 用户 2 的购物车
    {
      id: 5,
      userId: 2,
      productId: 2001,
      skuId: 2001001,
      productName: "MacBook Pro 14 英寸 M3 Pro",
      spec: "高配版",
      price: 17199,
      quantity: 1,
      image: IMG(2001),
      selected: true
    },
    {
      id: 6,
      userId: 2,
      productId: 8001,
      skuId: 8001001,
      productName: "智能运动手表 GT 5 Pro",
      spec: "标准版",
      price: 1488,
      quantity: 1,
      image: IMG(8001),
      selected: false
    }
  ];
  function mockCart() {
    const originalRequest = uni.request;
    uni.request = function(options) {
      var _a2, _b2, _c, _d, _e, _f;
      const url = options.url || "";
      if (url.includes("/cart/list") || url.includes("/cart") && options.method === "GET" && !url.includes("/cart/count")) {
        const params = options.data || {};
        const userId = params.userId || extractUserId$1(options.header);
        const items = cartItems.filter((item) => item.userId === Number(userId));
        formatAppLog("log", "at mock/cart.ts:104", `[Mock] 购物车列表: userId=${userId}, 共 ${items.length} 项`);
        return (_a2 = options.success) == null ? void 0 : _a2.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: items }
        });
      }
      if (url.includes("/cart/count")) {
        const params = options.data || {};
        const userId = params.userId || extractUserId$1(options.header);
        const count = cartItems.filter((item) => item.userId === Number(userId)).length;
        return (_b2 = options.success) == null ? void 0 : _b2.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: count }
        });
      }
      if (url.includes("/cart/add") || url.includes("/cart/add")) {
        const body = options.data || {};
        const userId = body.userId || extractUserId$1(options.header) || 1;
        const existing = cartItems.find(
          (item) => item.userId === Number(userId) && item.skuId === body.skuId
        );
        if (existing) {
          existing.quantity += body.quantity || 1;
          formatAppLog("log", "at mock/cart.ts:134", `[Mock] 更新购物车: ${existing.productName} x${existing.quantity}`);
        } else {
          const newItem = {
            id: cartItems.length + 1,
            userId: Number(userId),
            productId: body.productId,
            skuId: body.skuId,
            productName: body.productName || "未知商品",
            spec: body.spec || "",
            price: body.price || 0,
            quantity: body.quantity || 1,
            image: body.image || "",
            selected: true
          };
          cartItems.push(newItem);
          formatAppLog("log", "at mock/cart.ts:149", `[Mock] 添加到购物车: ${newItem.productName}`);
        }
        return (_c = options.success) == null ? void 0 : _c.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "已加入购物车", data: null }
        });
      }
      if (url.includes("/cart/update")) {
        const body = options.data || {};
        const item = cartItems.find((i) => i.id === body.id);
        if (item) {
          if (body.quantity !== void 0)
            item.quantity = body.quantity;
          if (body.selected !== void 0)
            item.selected = body.selected;
          formatAppLog("log", "at mock/cart.ts:165", `[Mock] 更新购物车项: id=${item.id}`);
        }
        return (_d = options.success) == null ? void 0 : _d.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: null }
        });
      }
      if (url.includes("/cart/delete") || url.includes("/cart/remove")) {
        const body = options.data || {};
        const ids = Array.isArray(body.ids) ? body.ids : [body.id];
        const userId = body.userId || extractUserId$1(options.header) || 1;
        let removed = 0;
        ids.forEach((id) => {
          const idx = cartItems.findIndex((item) => item.id === id && item.userId === Number(userId));
          if (idx > -1) {
            cartItems.splice(idx, 1);
            removed++;
          }
        });
        formatAppLog("log", "at mock/cart.ts:186", `[Mock] 删除购物车项: ${removed} 项`);
        return (_e = options.success) == null ? void 0 : _e.call(options, {
          statusCode: 200,
          data: { code: 200, msg: `已删除 ${removed} 项`, data: null }
        });
      }
      if (url.includes("/cart/selectAll") || url.includes("/cart/check-all")) {
        const body = options.data || {};
        const userId = body.userId || extractUserId$1(options.header) || 1;
        const selected = body.selected !== false;
        cartItems.filter((item) => item.userId === Number(userId)).forEach((item) => {
          item.selected = selected;
        });
        formatAppLog("log", "at mock/cart.ts:203", `[Mock] 全选购物车: ${selected ? "选中" : "取消"}`);
        return (_f = options.success) == null ? void 0 : _f.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: null }
        });
      }
      return originalRequest.call(uni, options);
    };
  }
  function extractUserId$1(header) {
    const token = (header == null ? void 0 : header.Authorization) || (header == null ? void 0 : header.authorization) || "";
    const match = token.match(/mock_token_(\d+)/);
    return match ? Number(match[1]) : null;
  }
  const mockCategories = [
    {
      id: 1,
      name: "手机",
      icon: "📱",
      parentId: 0,
      sortOrder: 1,
      children: []
    },
    {
      id: 2,
      name: "电脑",
      icon: "💻",
      parentId: 0,
      sortOrder: 2,
      children: []
    },
    {
      id: 3,
      name: "服饰",
      icon: "👔",
      parentId: 0,
      sortOrder: 3,
      children: []
    },
    {
      id: 4,
      name: "鞋靴",
      icon: "👟",
      parentId: 0,
      sortOrder: 4,
      children: []
    },
    {
      id: 5,
      name: "家居",
      icon: "🏠",
      parentId: 0,
      sortOrder: 5,
      children: []
    },
    {
      id: 6,
      name: "食品",
      icon: "🍎",
      parentId: 0,
      sortOrder: 6,
      children: []
    },
    {
      id: 7,
      name: "美妆",
      icon: "💄",
      parentId: 0,
      sortOrder: 7,
      children: []
    },
    {
      id: 8,
      name: "运动",
      icon: "⚽",
      parentId: 0,
      sortOrder: 8,
      children: []
    }
  ];
  function mockCategory() {
    const originalRequest = uni.request;
    uni.request = function(options) {
      var _a2, _b2, _c;
      const url = options.url || "";
      if (!url.includes("/api/category")) {
        return originalRequest.call(uni, options);
      }
      if (url.includes("/category/tree") || url.includes("/category/list")) {
        formatAppLog("log", "at mock/category.ts:58", `[Mock] 分类树: ${mockCategories.length} 个分类`);
        return (_a2 = options.success) == null ? void 0 : _a2.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: mockCategories }
        });
      }
      const detailMatch = url.match(/\/api\/category\/(\d+)/);
      if (detailMatch) {
        const id = Number(detailMatch[1]);
        const cat = mockCategories.find((c) => c.id === id);
        if (cat) {
          return (_b2 = options.success) == null ? void 0 : _b2.call(options, {
            statusCode: 200,
            data: { code: 200, msg: "ok", data: cat }
          });
        }
        return (_c = options.success) == null ? void 0 : _c.call(options, {
          statusCode: 200,
          data: { code: 404, msg: "分类不存在", data: null }
        });
      }
      formatAppLog("log", "at mock/category.ts:83", `[Mock] 分类接口未拦截: ${url}`);
      return originalRequest.call(uni, options);
    };
  }
  const mockAddresses = [
    {
      id: 1,
      userId: 1,
      name: "张三",
      phone: "13800138000",
      province: "广东省",
      city: "深圳市",
      district: "南山区",
      detail: "科技园路 1 号",
      isDefault: true
    },
    {
      id: 2,
      userId: 1,
      name: "张三",
      phone: "13800138000",
      province: "北京市",
      city: "海淀区",
      district: "中关村",
      detail: "中关村大街 1 号",
      isDefault: false
    },
    {
      id: 3,
      userId: 1,
      name: "张三（公司）",
      phone: "13800138000",
      province: "上海市",
      city: "浦东新区",
      district: "陆家嘴",
      detail: "世纪大道 100 号",
      isDefault: false
    },
    {
      id: 10,
      userId: 2,
      name: "李四",
      phone: "13800138001",
      province: "北京市",
      city: "朝阳区",
      district: "三里屯",
      detail: "三里屯路 10 号",
      isDefault: true
    }
  ];
  function mockAddress() {
    const originalRequest = uni.request;
    uni.request = function(options) {
      var _a2, _b2, _c, _d, _e, _f, _g;
      const url = options.url || "";
      if (!url.includes("/api/address")) {
        return originalRequest.call(uni, options);
      }
      if (url.includes("/address/list")) {
        const params = options.data || {};
        const userId = params.userId || extractUserId(options.header) || 1;
        const list = mockAddresses.filter((a) => a.userId === Number(userId));
        formatAppLog("log", "at mock/address.ts:74", `[Mock] 地址列表: userId=${userId}, 共 ${list.length} 条`);
        return (_a2 = options.success) == null ? void 0 : _a2.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: list }
        });
      }
      if (url.includes("/address/default")) {
        const params = options.data || {};
        const userId = params.userId || extractUserId(options.header) || 1;
        const defaultAddr = mockAddresses.find(
          (a) => a.userId === Number(userId) && a.isDefault
        );
        return (_b2 = options.success) == null ? void 0 : _b2.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: defaultAddr || null }
        });
      }
      if (url.includes("/address/add") || url.includes("/address/save")) {
        const body = options.data || {};
        const userId = extractUserId(options.header) || 1;
        const newAddr = {
          id: Date.now(),
          userId: Number(userId),
          name: body.name || "未知",
          phone: body.phone || "",
          province: body.province || "",
          city: body.city || "",
          district: body.district || "",
          detail: body.detail || "",
          isDefault: body.isDefault || false
        };
        mockAddresses.push(newAddr);
        formatAppLog("log", "at mock/address.ts:110", `[Mock] 新增地址: ${newAddr.name} (${newAddr.city}${newAddr.district})`);
        return (_c = options.success) == null ? void 0 : _c.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: newAddr }
        });
      }
      if (url.includes("/address/update")) {
        const body = options.data || {};
        const idx = mockAddresses.findIndex((a) => a.id === body.id);
        if (idx !== -1) {
          mockAddresses[idx] = { ...mockAddresses[idx], ...body };
          uni.setStorageSync("mock_addresses", JSON.stringify(mockAddresses));
          formatAppLog("log", "at mock/address.ts:125", `[Mock] 修改地址: id=${body.id}`);
        }
        return (_d = options.success) == null ? void 0 : _d.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: mockAddresses[idx] || null }
        });
      }
      if (url.includes("/address/delete")) {
        const deleteMatch = url.match(/\/address\/delete\/(\d+)/);
        const deleteId = deleteMatch ? Number(deleteMatch[1]) : ((_e = options.data) == null ? void 0 : _e.id) || 0;
        const filtered = mockAddresses.filter((a) => a.id !== deleteId);
        mockAddresses.length = 0;
        mockAddresses.push(...filtered);
        uni.setStorageSync("mock_addresses", JSON.stringify(mockAddresses));
        formatAppLog("log", "at mock/address.ts:143", `[Mock] 删除地址: id=${deleteId}`);
        return (_f = options.success) == null ? void 0 : _f.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: null }
        });
      }
      if (url.includes("/address/setDefault")) {
        const body = options.data || {};
        const targetId = body.id;
        const userId = extractUserId(options.header) || 1;
        mockAddresses.forEach((a) => {
          if (a.userId === Number(userId)) {
            a.isDefault = a.id === targetId;
          }
        });
        uni.setStorageSync("mock_addresses", JSON.stringify(mockAddresses));
        formatAppLog("log", "at mock/address.ts:162", `[Mock] 设置默认地址: id=${targetId}`);
        return (_g = options.success) == null ? void 0 : _g.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: null }
        });
      }
      formatAppLog("log", "at mock/address.ts:170", `[Mock] 地址接口未拦截: ${url}`);
      return originalRequest.call(uni, options);
    };
  }
  function extractUserId(header) {
    const token = (header == null ? void 0 : header.Authorization) || (header == null ? void 0 : header.authorization) || "";
    const match = token.match(/mock_token_(\d+)/);
    return match ? Number(match[1]) : null;
  }
  const mockShops = {
    3: { id: 1, sellerId: 3, shopName: "优品数码旗舰店", logo: "https://picsum.photos/seed/shop3/100/100", description: "主营数码产品、智能家居", status: 1, createTime: "2025-01-01 00:00:00" },
    4: { id: 2, sellerId: 4, shopName: "潮流服饰专营店", logo: "https://picsum.photos/seed/shop4/100/100", description: "潮流服饰、运动鞋", status: 1, createTime: "2025-01-01 00:00:00" },
    // zhangsan (ID=1) logged in as seller: create a default shop
    1: { id: 99, sellerId: 1, shopName: "张三的店铺", logo: "https://picsum.photos/seed/shop1/100/100", description: "我的店铺", status: 1, createTime: "2025-08-01 00:00:00" }
  };
  const mockCoupons = [
    { id: 101, name: "满1000减100", type: 1, value: 100, minAmount: 1e3, sellerId: 3, status: 1, startTime: "2025-01-01", endTime: "2025-12-31" },
    { id: 102, name: "满500减50", type: 1, value: 50, minAmount: 500, sellerId: 3, status: 1, startTime: "2025-01-01", endTime: "2025-12-31" },
    { id: 103, name: "满200减30", type: 1, value: 30, minAmount: 200, sellerId: 4, status: 1, startTime: "2025-01-01", endTime: "2025-12-31" },
    { id: 104, name: "9折券", type: 2, value: 0.9, minAmount: 0, sellerId: 4, status: 1, startTime: "2025-01-01", endTime: "2025-12-31" }
  ];
  function extractSellerId(header) {
    const token = (header == null ? void 0 : header.Authorization) || (header == null ? void 0 : header.authorization) || "";
    const match = token.match(/mock_token_(\d+)/);
    return match ? Number(match[1]) : 0;
  }
  function paginate$1(list, page = 1, size2 = 10) {
    const total = list.length;
    const totalPages = Math.ceil(total / size2);
    const start = (page - 1) * size2;
    const pagedList = list.slice(start, start + size2);
    return { list: pagedList, total, pageNum: page, pageSize: size2, totalPages };
  }
  function parseParams(data) {
    if (!data)
      return {};
    if (typeof data === "string") {
      const params = {};
      data.split("&").forEach((pair) => {
        const [key, val] = pair.split("=");
        if (key)
          params[decodeURIComponent(key)] = val ? decodeURIComponent(val) : "";
      });
      return params;
    }
    return data;
  }
  function mockSeller() {
    const originalRequest = uni.request;
    uni.request = function(options) {
      var _a2, _b2, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _A, _B, _C, _D, _E;
      const url = options.url || "";
      if (!url.includes("/api/seller/")) {
        return originalRequest.call(uni, options);
      }
      const sellerId = extractSellerId(options.header);
      const params = parseParams(options.data);
      const body = options.data || {};
      if (url.includes("/seller/shop") && !url.includes("/seller/shop/status") && (options.method === "GET" || !options.method)) {
        const shop = mockShops[sellerId];
        if (shop) {
          formatAppLog("log", "at mock/seller.ts:88", `[Mock] 卖家${sellerId}: 获取店铺信息 - ${shop.shopName}`);
          return (_a2 = options.success) == null ? void 0 : _a2.call(options, {
            statusCode: 200,
            data: { code: 200, msg: "ok", data: shop }
          });
        }
        formatAppLog("log", "at mock/seller.ts:94", `[Mock] 卖家${sellerId}: 店铺不存在`);
        return (_b2 = options.success) == null ? void 0 : _b2.call(options, {
          statusCode: 200,
          data: { code: 404, msg: "店铺不存在", data: null }
        });
      }
      if (url.includes("/seller/shop") && !url.includes("/seller/shop/status") && options.method === "PUT") {
        const shop = mockShops[sellerId];
        if (shop) {
          Object.assign(shop, body);
          formatAppLog("log", "at mock/seller.ts:108", `[Mock] 卖家${sellerId}: 更新店铺信息`);
          return (_c = options.success) == null ? void 0 : _c.call(options, {
            statusCode: 200,
            data: { code: 200, msg: "ok", data: shop }
          });
        }
        return (_d = options.success) == null ? void 0 : _d.call(options, {
          statusCode: 200,
          data: { code: 404, msg: "店铺不存在", data: null }
        });
      }
      if (url.includes("/seller/shop/status")) {
        const shop = mockShops[sellerId];
        if (shop) {
          shop.status = body.status;
          formatAppLog("log", "at mock/seller.ts:127", `[Mock] 卖家${sellerId}: 更新店铺状态为 ${body.status}`);
          return (_e = options.success) == null ? void 0 : _e.call(options, {
            statusCode: 200,
            data: { code: 200, msg: "ok", data: shop }
          });
        }
        return (_f = options.success) == null ? void 0 : _f.call(options, {
          statusCode: 200,
          data: { code: 404, msg: "店铺不存在", data: null }
        });
      }
      if (url.includes("/seller/product/list") || url.includes("/seller/product") && !url.includes("/seller/product/save") && !url.match(/\/seller\/product\/\d+/)) {
        let filtered = mockProducts.filter((p) => p.sellerId === sellerId);
        if (params.keyword) {
          const kw = String(params.keyword).toLowerCase();
          filtered = filtered.filter((p) => p.name.toLowerCase().includes(kw));
        }
        if (params.status !== void 0 && params.status !== "") {
          filtered = filtered.filter((p) => p.status === Number(params.status));
        }
        const pageNum = Number(params.page) || 1;
        const pageSize2 = Number(params.size) || 10;
        const result = paginate$1(filtered, pageNum, pageSize2);
        formatAppLog("log", "at mock/seller.ts:159", `[Mock] 卖家${sellerId}: 商品列表, 共${filtered.length}条, 第${pageNum}页`);
        return (_g = options.success) == null ? void 0 : _g.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: result }
        });
      }
      if (url.includes("/seller/product/save")) {
        if (body.id) {
          const idx = mockProducts.findIndex((p) => p.id === body.id);
          if (idx !== -1) {
            Object.assign(mockProducts[idx], body);
            formatAppLog("log", "at mock/seller.ts:175", `[Mock] 卖家${sellerId}: 更新商品 ${body.id}`);
            return (_h = options.success) == null ? void 0 : _h.call(options, {
              statusCode: 200,
              data: { code: 200, msg: "ok", data: mockProducts[idx] }
            });
          }
        }
        const newId = Math.max(...mockProducts.map((p) => p.id)) + 1;
        const newProduct = {
          name: body.name || "新商品",
          sellerId,
          mainImage: body.mainImage || `https://picsum.photos/seed/prod${newId}/200/200`,
          status: 1,
          price: body.price || 0,
          sales: 0,
          ...body,
          id: newId
        };
        mockProducts.push(newProduct);
        formatAppLog("log", "at mock/seller.ts:195", `[Mock] 卖家${sellerId}: 创建商品 ${newId} - ${newProduct.name}`);
        return (_i = options.success) == null ? void 0 : _i.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: newProduct }
        });
      }
      if (url.includes("/seller/product/") && options.method === "DELETE") {
        const idMatch = url.match(/\/seller\/product\/(\d+)/);
        if (idMatch) {
          const id = Number(idMatch[1]);
          const idx = mockProducts.findIndex((p) => p.id === id && p.sellerId === sellerId);
          if (idx !== -1) {
            mockProducts.splice(idx, 1);
            formatAppLog("log", "at mock/seller.ts:212", `[Mock] 卖家${sellerId}: 删除商品 ${id}`);
            return (_j = options.success) == null ? void 0 : _j.call(options, {
              statusCode: 200,
              data: { code: 200, msg: "ok", data: null }
            });
          }
        }
        return (_k = options.success) == null ? void 0 : _k.call(options, {
          statusCode: 200,
          data: { code: 404, msg: "商品不存在", data: null }
        });
      }
      if (url.includes("/seller/product/") && url.includes("/status") && options.method === "PUT") {
        const idMatch = url.match(/\/seller\/product\/(\d+)\/status/);
        if (idMatch) {
          const id = Number(idMatch[1]);
          const product = mockProducts.find((p) => p.id === id && p.sellerId === sellerId);
          if (product) {
            product.status = body.status;
            formatAppLog("log", "at mock/seller.ts:235", `[Mock] 卖家${sellerId}: 商品 ${id} 状态更新为 ${body.status}`);
            return (_l = options.success) == null ? void 0 : _l.call(options, {
              statusCode: 200,
              data: { code: 200, msg: "ok", data: product }
            });
          }
        }
        return (_m = options.success) == null ? void 0 : _m.call(options, {
          statusCode: 200,
          data: { code: 404, msg: "商品不存在", data: null }
        });
      }
      if (url.includes("/seller/product/") && options.method === "PUT") {
        const flagMatch = url.match(/\/seller\/product\/(\d+)\/(isHot|isNew|isSeckill)/);
        if (flagMatch) {
          const id = Number(flagMatch[1]);
          const flag = flagMatch[2];
          const product = mockProducts.find((p) => p.id === id && p.sellerId === sellerId);
          if (product) {
            product[flag] = body.value;
            formatAppLog("log", "at mock/seller.ts:261", `[Mock] 卖家${sellerId}: 商品 ${id} ${flag} = ${body.value}`);
            return (_n = options.success) == null ? void 0 : _n.call(options, {
              statusCode: 200,
              data: { code: 200, msg: "ok", data: product }
            });
          }
          return (_o = options.success) == null ? void 0 : _o.call(options, {
            statusCode: 200,
            data: { code: 404, msg: "商品不存在", data: null }
          });
        }
      }
      if (url.includes("/seller/order/list") || url.includes("/seller/order") && !url.match(/\/seller\/order\/\d+/)) {
        let filtered = mockOrders.filter((o) => o.sellerId === sellerId);
        if (params.status) {
          filtered = filtered.filter((o) => o.status === params.status);
        }
        const pageNum = Number(params.page) || 1;
        const pageSize2 = Number(params.size) || 10;
        const result = paginate$1(filtered, pageNum, pageSize2);
        formatAppLog("log", "at mock/seller.ts:289", `[Mock] 卖家${sellerId}: 订单列表, 共${filtered.length}条, 第${pageNum}页`);
        return (_p = options.success) == null ? void 0 : _p.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: result }
        });
      }
      if (url.includes("/seller/order/") && url.includes("/ship") && options.method === "PUT") {
        const idMatch = url.match(/\/seller\/order\/(\d+)\/ship/);
        if (idMatch) {
          const id = Number(idMatch[1]);
          const order = mockOrders.find((o) => o.id === id && o.sellerId === sellerId);
          if (order && order.status === "pending_ship") {
            order.status = "pending_receipt";
            order.deliveryTime = (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").slice(0, 19);
            formatAppLog("log", "at mock/seller.ts:307", `[Mock] 卖家${sellerId}: 订单 ${order.orderNo} 已发货`);
            return (_q = options.success) == null ? void 0 : _q.call(options, {
              statusCode: 200,
              data: { code: 200, msg: "ok", data: order }
            });
          }
        }
        return (_r = options.success) == null ? void 0 : _r.call(options, {
          statusCode: 200,
          data: { code: 400, msg: "订单状态不允许发货", data: null }
        });
      }
      if (url.includes("/seller/order/") && url.includes("/cancel") && options.method === "PUT") {
        const idMatch = url.match(/\/seller\/order\/(\d+)\/cancel/);
        if (idMatch) {
          const id = Number(idMatch[1]);
          const order = mockOrders.find((o) => o.id === id && o.sellerId === sellerId);
          if (order && order.status === "pending_ship") {
            order.status = "cancelled";
            formatAppLog("log", "at mock/seller.ts:330", `[Mock] 卖家${sellerId}: 订单 ${order.orderNo} 已取消`);
            return (_s = options.success) == null ? void 0 : _s.call(options, {
              statusCode: 200,
              data: { code: 200, msg: "ok", data: order }
            });
          }
        }
        return (_t = options.success) == null ? void 0 : _t.call(options, {
          statusCode: 200,
          data: { code: 400, msg: "订单状态不允许取消", data: null }
        });
      }
      if (url.includes("/seller/promotion/coupon/list") || url.includes("/seller/promotion/coupon") && !url.match(/\/seller\/promotion\/coupon\/\d+/)) {
        const filtered = mockCoupons.filter((c) => c.sellerId === sellerId);
        formatAppLog("log", "at mock/seller.ts:348", `[Mock] 卖家${sellerId}: 优惠券列表, 共${filtered.length}条`);
        return (_u = options.success) == null ? void 0 : _u.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: filtered }
        });
      }
      if (url.includes("/seller/promotion/coupon/save")) {
        if (body.id) {
          const idx = mockCoupons.findIndex((c) => c.id === body.id && c.sellerId === sellerId);
          if (idx !== -1) {
            Object.assign(mockCoupons[idx], body);
            formatAppLog("log", "at mock/seller.ts:363", `[Mock] 卖家${sellerId}: 更新优惠券 ${body.id}`);
            return (_v = options.success) == null ? void 0 : _v.call(options, {
              statusCode: 200,
              data: { code: 200, msg: "ok", data: mockCoupons[idx] }
            });
          }
        }
        const newId = Math.max(...mockCoupons.map((c) => c.id)) + 1;
        const newCoupon = {
          name: body.name || "新优惠券",
          type: body.type || 1,
          value: body.value || 0,
          minAmount: body.minAmount || 0,
          sellerId,
          status: 1,
          startTime: body.startTime || "",
          endTime: body.endTime || "",
          ...body,
          id: newId
        };
        mockCoupons.push(newCoupon);
        formatAppLog("log", "at mock/seller.ts:385", `[Mock] 卖家${sellerId}: 创建优惠券 ${newId} - ${newCoupon.name}`);
        return (_w = options.success) == null ? void 0 : _w.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: newCoupon }
        });
      }
      if (url.includes("/seller/promotion/coupon/") && options.method === "DELETE") {
        const idMatch = url.match(/\/seller\/promotion\/coupon\/(\d+)/);
        if (idMatch) {
          const id = Number(idMatch[1]);
          const idx = mockCoupons.findIndex((c) => c.id === id && c.sellerId === sellerId);
          if (idx !== -1) {
            mockCoupons.splice(idx, 1);
            formatAppLog("log", "at mock/seller.ts:402", `[Mock] 卖家${sellerId}: 删除优惠券 ${id}`);
            return (_x = options.success) == null ? void 0 : _x.call(options, {
              statusCode: 200,
              data: { code: 200, msg: "ok", data: null }
            });
          }
        }
        return (_y = options.success) == null ? void 0 : _y.call(options, {
          statusCode: 200,
          data: { code: 404, msg: "优惠券不存在", data: null }
        });
      }
      if (url.includes("/seller/promotion/coupon/") && url.includes("/status") && options.method === "PUT") {
        const idMatch = url.match(/\/seller\/promotion\/coupon\/(\d+)\/status/);
        if (idMatch) {
          const id = Number(idMatch[1]);
          const coupon = mockCoupons.find((c) => c.id === id && c.sellerId === sellerId);
          if (coupon) {
            coupon.status = body.status;
            formatAppLog("log", "at mock/seller.ts:425", `[Mock] 卖家${sellerId}: 优惠券 ${id} 状态更新为 ${body.status}`);
            return (_z = options.success) == null ? void 0 : _z.call(options, {
              statusCode: 200,
              data: { code: 200, msg: "ok", data: coupon }
            });
          }
        }
        return (_A = options.success) == null ? void 0 : _A.call(options, {
          statusCode: 200,
          data: { code: 404, msg: "优惠券不存在", data: null }
        });
      }
      if (url.includes("/seller/finance/overview")) {
        const sellerOrders = mockOrders.filter((o) => o.sellerId === sellerId);
        const completedOrders = sellerOrders.filter((o) => o.status === "completed");
        const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
        const todayOrders = sellerOrders.filter((o) => {
          var _a3;
          return (_a3 = o.createTime) == null ? void 0 : _a3.startsWith(today);
        });
        const overview = {
          todaySales: todayOrders.reduce((sum, o) => sum + (o.payAmount || 0), 0),
          weekSales: completedOrders.reduce((sum, o) => sum + (o.payAmount || 0), 0),
          monthSales: completedOrders.reduce((sum, o) => sum + (o.payAmount || 0), 0),
          todayOrders: todayOrders.length,
          validOrders: completedOrders.length,
          avgOrderAmount: completedOrders.length ? Math.round(completedOrders.reduce((sum, o) => sum + (o.payAmount || 0), 0) / completedOrders.length) : 0
        };
        formatAppLog("log", "at mock/seller.ts:456", `[Mock] 卖家${sellerId}: 财务概览, 今日销售额 ${overview.todaySales}`);
        return (_B = options.success) == null ? void 0 : _B.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: overview }
        });
      }
      if (url.includes("/seller/finance/trend")) {
        const sellerOrders = mockOrders.filter((o) => o.sellerId === sellerId);
        const trend = [];
        for (let i = 6; i >= 0; i--) {
          const d = /* @__PURE__ */ new Date();
          d.setDate(d.getDate() - i);
          const dateStr = d.toISOString().slice(0, 10);
          const dayOrders = sellerOrders.filter((o) => {
            var _a3;
            return o.status === "completed" && ((_a3 = o.createTime) == null ? void 0 : _a3.startsWith(dateStr));
          });
          const amount = dayOrders.reduce((sum, o) => sum + (o.payAmount || 0), 0);
          trend.push({ date: dateStr, amount });
        }
        formatAppLog("log", "at mock/seller.ts:479", `[Mock] 卖家${sellerId}: 销售趋势, ${trend.length} 天数据`);
        return (_C = options.success) == null ? void 0 : _C.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: trend }
        });
      }
      if (url.includes("/seller/finance/orders")) {
        const sellerOrders = mockOrders.filter((o) => o.sellerId === sellerId);
        const pageNum = Number(params.page) || 1;
        const pageSize2 = Number(params.size) || 10;
        const result = paginate$1(sellerOrders, pageNum, pageSize2);
        formatAppLog("log", "at mock/seller.ts:496", `[Mock] 卖家${sellerId}: 财务订单明细, 共${sellerOrders.length}条`);
        return (_D = options.success) == null ? void 0 : _D.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: result }
        });
      }
      if (url.includes("/seller/finance/top-products")) {
        const sellerOrders = mockOrders.filter((o) => o.sellerId === sellerId);
        const productMap = {};
        for (const order of sellerOrders) {
          if (order.status === "completed" || order.status === "pending_receipt") {
            let items = [];
            try {
              items = typeof order.items === "string" ? JSON.parse(order.items) : order.items;
            } catch {
            }
            for (const item of items) {
              const pid = item.productId;
              if (!productMap[pid]) {
                productMap[pid] = { productId: pid, productName: item.productName, quantity: 0, amount: 0 };
              }
              productMap[pid].quantity += item.quantity || 0;
              productMap[pid].amount += (item.price || 0) * (item.quantity || 0);
            }
          }
        }
        const topProducts = Object.values(productMap).sort((a, b) => b.amount - a.amount);
        formatAppLog("log", "at mock/seller.ts:531", `[Mock] 卖家${sellerId}: 热销商品排行, 共${topProducts.length}个`);
        return (_E = options.success) == null ? void 0 : _E.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: topProducts }
        });
      }
      formatAppLog("log", "at mock/seller.ts:541", `[Mock] 卖家接口未拦截: ${url}`);
      return originalRequest.call(uni, options);
    };
  }
  const mockUsers = [
    { id: 1, username: "zhangsan", nickname: "张三", phone: "13800138000", avatar: "https://picsum.photos/seed/user1/100/100", role: "user", createTime: "2025-01-01 00:00:00" },
    { id: 2, username: "lisi", nickname: "李四", phone: "13800138001", avatar: "https://picsum.photos/seed/user2/100/100", role: "user", createTime: "2025-01-05 00:00:00" },
    { id: 3, username: "seller01", nickname: "优品数码旗舰店", phone: "13800138002", avatar: "https://picsum.photos/seed/user3/100/100", role: "seller", shopName: "优品数码旗舰店", createTime: "2025-01-10 00:00:00" },
    { id: 4, username: "seller02", nickname: "潮流服饰专营店", phone: "13800138003", avatar: "https://picsum.photos/seed/user4/100/100", role: "seller", shopName: "潮流服饰专营店", createTime: "2025-01-10 00:00:00" },
    { id: 5, username: "admin", nickname: "系统管理员", phone: "13800138004", avatar: "https://picsum.photos/seed/user5/100/100", role: "admin", createTime: "2025-01-01 00:00:00" }
  ];
  function paginate(list, page = 1, size2 = 10) {
    const total = list.length;
    const totalPages = Math.ceil(total / size2);
    const start = (page - 1) * size2;
    const pagedList = list.slice(start, start + size2);
    return { list: pagedList, total, pageNum: page, pageSize: size2, totalPages };
  }
  function getToday() {
    const now2 = /* @__PURE__ */ new Date();
    const y = now2.getFullYear();
    const m = String(now2.getMonth() + 1).padStart(2, "0");
    const d = String(now2.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }
  function mockAdmin() {
    const originalRequest = uni.request;
    uni.request = function(options) {
      var _a2, _b2, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p;
      const url = options.url || "";
      if (!url.includes("/api/admin/")) {
        return originalRequest.call(uni, options);
      }
      if (url.includes("/admin/dashboard")) {
        const today = getToday();
        const todayOrders = mockOrders.filter((o) => {
          var _a3;
          return (_a3 = o.createTime) == null ? void 0 : _a3.startsWith(today);
        }).length;
        const todayRevenue = mockOrders.filter((o) => o.status === "completed").reduce((sum, o) => sum + (o.payAmount || 0), 0);
        formatAppLog("log", "at mock/admin.ts:63", "[Mock] 管理员看板: 返回聚合统计数据");
        return (_a2 = options.success) == null ? void 0 : _a2.call(options, {
          statusCode: 200,
          data: {
            code: 200,
            msg: "ok",
            data: {
              productCount: mockProducts.length,
              userCount: mockUsers.length,
              todayOrders,
              todayRevenue
            }
          }
        });
      }
      if (url.includes("/admin/product/save")) {
        const body = options.data || {};
        if (body.id) {
          const idx = mockProducts.findIndex((p) => p.id === body.id);
          if (idx !== -1) {
            Object.assign(mockProducts[idx], body);
            formatAppLog("log", "at mock/admin.ts:87", `[Mock] 管理员商品管理: 更新商品 id=${body.id}`);
            return (_b2 = options.success) == null ? void 0 : _b2.call(options, {
              statusCode: 200,
              data: { code: 200, msg: "ok", data: mockProducts[idx] }
            });
          }
          return (_c = options.success) == null ? void 0 : _c.call(options, {
            statusCode: 200,
            data: { code: 404, msg: "商品不存在", data: null }
          });
        }
        const newId = Math.max(...mockProducts.map((p) => p.id)) + 1;
        const newProduct = {
          ...body,
          id: newId,
          createTime: (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").slice(0, 19)
        };
        mockProducts.push(newProduct);
        formatAppLog("log", "at mock/admin.ts:106", `[Mock] 管理员商品管理: 新增商品 id=${newId}`);
        return (_d = options.success) == null ? void 0 : _d.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: newProduct }
        });
      }
      if (url.includes("/admin/product/") && options.method === "DELETE") {
        const idMatch = url.match(/\/admin\/product\/(\d+)/);
        if (idMatch) {
          const id = Number(idMatch[1]);
          const idx = mockProducts.findIndex((p) => p.id === id);
          if (idx !== -1) {
            mockProducts.splice(idx, 1);
            formatAppLog("log", "at mock/admin.ts:121", `[Mock] 管理员商品管理: 删除商品 id=${id}`);
            return (_e = options.success) == null ? void 0 : _e.call(options, {
              statusCode: 200,
              data: { code: 200, msg: "ok", data: true }
            });
          }
          return (_f = options.success) == null ? void 0 : _f.call(options, {
            statusCode: 200,
            data: { code: 404, msg: "商品不存在", data: null }
          });
        }
      }
      if (url.includes("/admin/product/list")) {
        const params = options.data || {};
        let filtered = [...mockProducts];
        if (params.keyword) {
          const kw = String(params.keyword).toLowerCase();
          filtered = filtered.filter((p) => p.name.toLowerCase().includes(kw));
        }
        if (params.categoryId) {
          filtered = filtered.filter((p) => p.categoryId === Number(params.categoryId));
        }
        const page = Number(params.page) || 1;
        const size2 = Number(params.size) || 10;
        const result = paginate(filtered, page, size2);
        formatAppLog("log", "at mock/admin.ts:153", `[Mock] 管理员商品管理: 商品列表, 共 ${filtered.length} 条`);
        return (_g = options.success) == null ? void 0 : _g.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: result }
        });
      }
      if (url.includes("/admin/order/") && url.includes("/ship")) {
        const idMatch = url.match(/\/admin\/order\/(\d+)\/ship/);
        if (idMatch) {
          const id = Number(idMatch[1]);
          const order = mockOrders.find((o) => o.id === id);
          if (order) {
            order.status = "pending_receipt";
            order.deliveryTime = (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").slice(0, 19);
            formatAppLog("log", "at mock/admin.ts:169", `[Mock] 管理员订单管理: 订单 ${order.orderNo} 已发货`);
            return (_h = options.success) == null ? void 0 : _h.call(options, {
              statusCode: 200,
              data: { code: 200, msg: "ok", data: order }
            });
          }
          return (_i = options.success) == null ? void 0 : _i.call(options, {
            statusCode: 200,
            data: { code: 404, msg: "订单不存在", data: null }
          });
        }
      }
      if (url.includes("/admin/order/") && url.includes("/cancel")) {
        const idMatch = url.match(/\/admin\/order\/(\d+)\/cancel/);
        if (idMatch) {
          const id = Number(idMatch[1]);
          const order = mockOrders.find((o) => o.id === id);
          if (order && (order.status === "pending_ship" || order.status === "pending_payment")) {
            order.status = "cancelled";
            formatAppLog("log", "at mock/admin.ts:190", `[Mock] 管理员订单管理: 订单 ${order.orderNo} 已取消`);
            return (_j = options.success) == null ? void 0 : _j.call(options, {
              statusCode: 200,
              data: { code: 200, msg: "ok", data: order }
            });
          }
          return (_k = options.success) == null ? void 0 : _k.call(options, {
            statusCode: 200,
            data: { code: 400, msg: "订单状态不允许取消", data: null }
          });
        }
      }
      if (url.includes("/admin/order/list")) {
        const params = options.data || {};
        let filtered = [...mockOrders];
        if (params.status) {
          filtered = filtered.filter((o) => o.status === params.status);
        }
        const page = Number(params.page) || 1;
        const size2 = Number(params.size) || 10;
        const result = paginate(filtered, page, size2);
        formatAppLog("log", "at mock/admin.ts:217", `[Mock] 管理员订单管理: 订单列表, 共 ${filtered.length} 条`);
        return (_l = options.success) == null ? void 0 : _l.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: result }
        });
      }
      if (url.includes("/admin/user/") && url.includes("/status")) {
        const idMatch = url.match(/\/admin\/user\/(\d+)\/status/);
        if (idMatch) {
          const id = Number(idMatch[1]);
          if (id === 5) {
            return (_m = options.success) == null ? void 0 : _m.call(options, {
              statusCode: 200,
              data: { code: 400, msg: "不允许修改管理员账户", data: null }
            });
          }
          const user = mockUsers.find((u) => u.id === id);
          if (user) {
            const body = options.data || {};
            if (body.role) {
              user.role = body.role;
            }
            formatAppLog("log", "at mock/admin.ts:242", `[Mock] 管理员用户管理: 用户 ${user.username} 角色更新为 ${user.role}`);
            return (_n = options.success) == null ? void 0 : _n.call(options, {
              statusCode: 200,
              data: { code: 200, msg: "ok", data: user }
            });
          }
          return (_o = options.success) == null ? void 0 : _o.call(options, {
            statusCode: 200,
            data: { code: 404, msg: "用户不存在", data: null }
          });
        }
      }
      if (url.includes("/admin/user/list")) {
        const params = options.data || {};
        let filtered = [...mockUsers];
        if (params.keyword) {
          const kw = String(params.keyword).toLowerCase();
          filtered = filtered.filter(
            (u) => u.username.toLowerCase().includes(kw) || u.nickname && u.nickname.toLowerCase().includes(kw)
          );
        }
        if (params.role) {
          filtered = filtered.filter((u) => u.role === params.role);
        }
        const page = Number(params.page) || 1;
        const size2 = Number(params.size) || 10;
        const result = paginate(filtered, page, size2);
        formatAppLog("log", "at mock/admin.ts:277", `[Mock] 管理员用户管理: 用户列表, 共 ${filtered.length} 条`);
        return (_p = options.success) == null ? void 0 : _p.call(options, {
          statusCode: 200,
          data: { code: 200, msg: "ok", data: result }
        });
      }
      return originalRequest.call(uni, options);
    };
  }
  function setupMock() {
    formatAppLog("log", "at mock/index.ts:19", "[Mock] Mock 系统已启用");
    mockCart();
    mockOrder();
    mockProduct();
    mockPromotion();
    mockCategory();
    mockUser();
    mockSeller();
    mockAdmin();
    mockAddress();
  }
  var _a, _b;
  const isH5$1 = typeof uni !== "undefined" ? ["web", "h5", void 0].includes((_b = (_a = uni == null ? void 0 : uni.getSystemInfoSync()) == null ? void 0 : _a.uniPlatform) == null ? void 0 : _b.toLocaleLowerCase()) : true;
  const updateStorage = (strategy, store, options) => {
    const storage2 = strategy.storage;
    const storeKey = strategy.key || store.$id;
    const isCustomStorage = isH5$1 || (options == null ? void 0 : options.enforceCustomStorage);
    if (strategy.paths) {
      const partialState = strategy.paths.reduce((finalObj, key) => {
        finalObj[key] = store.$state[key];
        return finalObj;
      }, {});
      if (isCustomStorage && storage2) {
        storage2.setItem(storeKey, JSON.stringify(partialState));
      } else {
        uni.setStorage({ key: storeKey, data: JSON.stringify(partialState) });
      }
    } else if (isCustomStorage && storage2) {
      storage2.setItem(storeKey, JSON.stringify(store.$state));
    } else {
      uni.setStorage({ key: storeKey, data: JSON.stringify(store.$state) });
    }
  };
  var index = ({ options, store }) => {
    var _a2, _b2, _c, _d, _e, _f;
    if ((_a2 = options.persist) == null ? void 0 : _a2.enabled) {
      const defaultStrat = [
        {
          key: store.$id,
          storage: ((_b2 = options.persist) == null ? void 0 : _b2.H5Storage) || (window == null ? void 0 : window.sessionStorage)
        }
      ];
      const strategies = ((_d = (_c = options.persist) == null ? void 0 : _c.strategies) == null ? void 0 : _d.length) ? (_e = options.persist) == null ? void 0 : _e.strategies : defaultStrat;
      strategies.forEach((strategy) => {
        var _a3, _b3;
        const storage2 = strategy.storage || ((_a3 = options.persist) == null ? void 0 : _a3.H5Storage) || (window == null ? void 0 : window.sessionStorage);
        const storeKey = strategy.key || store.$id;
        let storageResult;
        if (isH5$1 || ((_b3 = options.persist) == null ? void 0 : _b3.enforceCustomStorage)) {
          storageResult = storage2.getItem(storeKey);
        } else {
          storageResult = uni.getStorageSync(storeKey);
        }
        if (storageResult) {
          store.$patch(JSON.parse(storageResult));
          updateStorage(strategy, store, options.persist);
        }
      });
      store.$subscribe(() => {
        strategies.forEach((strategy) => {
          updateStorage(strategy, store, options.persist);
        });
      }, { detached: ((_f = options.persist) == null ? void 0 : _f.detached) ? true : false });
    }
  };
  const pinia = createPinia();
  pinia.use(index);
  function setupStore(app) {
    app.use(pinia);
  }
  const LT = {
    Launch: "1",
    Hide: "3",
    Page: "11",
    Event: "21",
    Error: "31",
    Push: "101"
  };
  const CST = {
    ColdLaunch: 1,
    BackgroundTimeout: 2,
    PageInactiveTimeout: 3
  };
  const IEY = {
    No: 0,
    Yes: 1
  };
  function toIey(input) {
    if (input === true || input === 1 || input === "1")
      return IEY.Yes;
    return IEY.No;
  }
  function __awaiter(thisArg, _arguments, P, generator) {
    function adopt(value) {
      return value instanceof P ? value : new P(function(resolve) {
        resolve(value);
      });
    }
    return new (P || (P = Promise))(function(resolve, reject) {
      function fulfilled(value) {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      }
      function rejected(value) {
        try {
          step(generator["throw"](value));
        } catch (e) {
          reject(e);
        }
      }
      function step(result) {
        result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
      }
      step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
  }
  typeof SuppressedError === "function" ? SuppressedError : function(error, suppressed, message) {
    var e = new Error(message);
    return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
  };
  const DEFAULT_MAX_LENGTH = 4096;
  const TRUNCATED_SUFFIX = "…[truncated]";
  function safeStringify(value, max = DEFAULT_MAX_LENGTH) {
    var _a2;
    if (value === void 0)
      return "";
    let raw;
    if (typeof value === "string") {
      raw = value;
    } else {
      const seen = /* @__PURE__ */ new WeakSet();
      try {
        raw = (_a2 = JSON.stringify(value, (_key, val) => {
          if (typeof val === "object" && val !== null) {
            if (seen.has(val))
              return "[Circular]";
            seen.add(val);
          }
          if (typeof val === "bigint")
            return val.toString();
          if (typeof val === "function")
            return `[Function ${val.name || "anonymous"}]`;
          return val;
        })) !== null && _a2 !== void 0 ? _a2 : "";
      } catch (e) {
        raw = `[Unserializable: ${e.message}]`;
      }
    }
    if (raw.length > max) {
      return raw.slice(0, Math.max(0, max - TRUNCATED_SUFFIX.length)) + TRUNCATED_SUFFIX;
    }
    return raw;
  }
  function tryRun(fn, fallback) {
    try {
      return fn();
    } catch (_a2) {
      return fallback;
    }
  }
  function withRetry(fn, opts) {
    return __awaiter(this, void 0, void 0, function* () {
      var _a2;
      const total = Math.max(1, Math.floor(opts.times));
      const sleep = (_a2 = opts.sleep) !== null && _a2 !== void 0 ? _a2 : defaultSleep;
      let lastErr;
      for (let attempt = 1; attempt <= total; attempt++) {
        try {
          return yield fn();
        } catch (e) {
          lastErr = e;
          if (attempt >= total)
            break;
          yield sleep(opts.baseDelayMs * Math.pow(2, attempt - 1));
        }
      }
      throw lastErr;
    });
  }
  function defaultSleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
  function isUsableUniRuntime(candidate) {
    if (candidate == null || typeof candidate !== "object")
      return false;
    const u = candidate;
    return typeof u.getStorageSync === "function" || typeof u.onCreateVueApp === "function" || typeof u.request === "function" || typeof u.onAppShow === "function";
  }
  function getModuleUniCandidate() {
    if (typeof uni === "undefined" || uni == null || typeof uni !== "object") {
      return void 0;
    }
    return uni;
  }
  function getWindowObject() {
    try {
      const w = Function('return typeof window !== "undefined" ? window : undefined')();
      return w != null ? w : void 0;
    } catch (_a2) {
      return void 0;
    }
  }
  function getGlobalObject() {
    if (typeof globalThis !== "undefined" && globalThis != null) {
      return globalThis;
    }
    if (typeof global !== "undefined" && global != null) {
      return global;
    }
    if (typeof self !== "undefined" && self != null) {
      return self;
    }
    const win = getWindowObject();
    if (win)
      return win;
    return {};
  }
  function buildInjectedUniRuntime() {
    try {
      const out = {};
      const pick = (name, fn) => {
        if (typeof fn === "function")
          out[name] = fn;
      };
      pick("getStorageSync", uni.getStorageSync);
      pick("setStorageSync", uni.setStorageSync);
      pick("removeStorageSync", uni.removeStorageSync);
      pick("getSystemInfoSync", uni.getSystemInfoSync);
      pick("getDeviceInfo", uni.getDeviceInfo);
      pick("getAppBaseInfo", uni.getAppBaseInfo);
      pick("getWindowInfo", uni.getWindowInfo);
      pick("getNetworkType", uni.getNetworkType);
      pick("request", uni.request);
      pick("onAppShow", uni.onAppShow);
      pick("offAppShow", uni.offAppShow);
      pick("onAppHide", uni.onAppHide);
      pick("offAppHide", uni.offAppHide);
      pick("onAppLaunch", uni.onAppLaunch);
      pick("offAppLaunch", uni.offAppLaunch);
      pick("getLaunchOptionsSync", uni.getLaunchOptionsSync);
      pick("addInterceptor", uni.addInterceptor);
      pick("removeInterceptor", uni.removeInterceptor);
      pick("getPushClientId", uni.getPushClientId);
      pick("getAccountInfoSync", uni.getAccountInfoSync);
      pick("onCreateVueApp", uni.onCreateVueApp);
      return Object.keys(out).length > 0 ? out : void 0;
    } catch (_e) {
      return void 0;
    }
  }
  function probeUniRuntime() {
    const globalThisAvailable = typeof globalThis !== "undefined";
    const g = getGlobalObject();
    const globalUni = g.uni;
    const globalThisHasUni = globalUni != null && typeof globalUni === "object";
    const globalThisUniStub = globalThisHasUni && !isUsableUniRuntime(globalUni);
    const moduleUni = getModuleUniCandidate();
    const moduleUniDefined = moduleUni != null;
    if (isUsableUniRuntime(globalUni)) {
      return {
        resolved: true,
        source: "globalThis",
        globalThisHasUni: true,
        globalThisUniStub: false,
        moduleUniDefined,
        globalThisAvailable,
        uni: globalUni
      };
    }
    if (isUsableUniRuntime(moduleUni)) {
      return {
        resolved: true,
        source: "module",
        globalThisHasUni,
        globalThisUniStub,
        moduleUniDefined: true,
        globalThisAvailable,
        uni: moduleUni
      };
    }
    const injectedUni = buildInjectedUniRuntime();
    if (isUsableUniRuntime(injectedUni)) {
      return {
        resolved: true,
        source: "injected",
        globalThisHasUni,
        globalThisUniStub,
        moduleUniDefined,
        globalThisAvailable,
        uni: injectedUni
      };
    }
    return {
      resolved: false,
      source: "none",
      globalThisHasUni,
      globalThisUniStub,
      moduleUniDefined,
      globalThisAvailable,
      uni: void 0
    };
  }
  function resolveUniRuntime() {
    const probe = probeUniRuntime();
    return probe.resolved ? probe.uni : void 0;
  }
  const TAG = "[uni统计 2.0]";
  let runtimeDebug;
  let muteNonDebug;
  function preferSingleLineConsole() {
    return isAndroidOrIosRuntime();
  }
  function isAndroidOrIosRuntime() {
    var _a2, _b2, _c, _d, _e, _f, _g, _h;
    const raw = (_a2 = "app") !== null && _a2 !== void 0 ? _a2 : "";
    const g = getGlobalObject();
    if (raw === "app" || raw === "app-plus" || raw === "app-harmony") {
      const n2 = (_d = (_c = (_b2 = g.plus) === null || _b2 === void 0 ? void 0 : _b2.os) === null || _c === void 0 ? void 0 : _c.name) === null || _d === void 0 ? void 0 : _d.toLowerCase();
      if (!n2)
        return false;
      if (n2.includes("android"))
        return true;
      if (n2 === "ios" || n2.includes("iphone"))
        return true;
      return false;
    }
    if (raw.startsWith("mp-")) {
      try {
        const p = (_h = (_g = (_f = (_e = g.uni) === null || _e === void 0 ? void 0 : _e.getSystemInfoSync) === null || _f === void 0 ? void 0 : _f.call(_e)) === null || _g === void 0 ? void 0 : _g.platform) === null || _h === void 0 ? void 0 : _h.toLowerCase();
        return p === "android" || p === "ios";
      } catch (_j) {
        return false;
      }
    }
    return false;
  }
  function stringifyObjectArgForNative(value) {
    if (value === null || value === void 0)
      return value;
    if (typeof value !== "object")
      return value;
    if (value instanceof Error)
      return `${value.name}: ${value.message}`;
    return safeStringify(value);
  }
  function formatLogArgForNativeConsole(value) {
    if (value === null)
      return "null";
    if (value === void 0)
      return "undefined";
    if (typeof value === "string")
      return value;
    if (typeof value === "number" || typeof value === "boolean") {
      return String(value);
    }
    if (typeof value === "bigint")
      return String(value);
    if (typeof value === "symbol") {
      try {
        return value.toString();
      } catch (_a2) {
        return "?";
      }
    }
    if (typeof value === "function") {
      const fn = value;
      return `[Function ${fn.name || "anonymous"}]`;
    }
    if (typeof value === "object") {
      if (value instanceof Error)
        return `${value.name}: ${value.message}`;
      return safeStringify(value);
    }
    return String(value);
  }
  function isNonDebugMuted() {
    if (muteNonDebug !== void 0)
      return muteNonDebug;
    return false;
  }
  function setMuteNonDebug(value) {
    muteNonDebug = value;
  }
  function emitConsole(method, args) {
    if (method !== "log" && isNonDebugMuted())
      return;
    const fn = console[method];
    if (!preferSingleLineConsole()) {
      fn.call(console, TAG, ...args);
      return;
    }
    const mapped = isAndroidOrIosRuntime() ? args.map(stringifyObjectArgForNative) : args;
    if (mapped.length === 0) {
      fn.call(console, TAG);
      return;
    }
    const body = mapped.map(formatLogArgForNativeConsole).join(" ");
    fn.call(console, `${TAG} ${body}`);
  }
  function isDebug() {
    if (runtimeDebug !== void 0)
      return runtimeDebug;
    const v = "false";
    return v === true;
  }
  function setDebug(value) {
    runtimeDebug = value;
  }
  const logger = {
    debug(...args) {
      if (!isDebug())
        return;
      emitConsole("log", args);
    },
    info(...args) {
      emitConsole("info", args);
    },
    warn(...args) {
      emitConsole("warn", args);
    },
    error(...args) {
      emitConsole("error", args);
    },
    setDebug,
    isDebug,
    setMuteNonDebug
  };
  const NAMESPACE_ROOT = "UNI_STAT_DATA";
  const LEGACY_NAMESPACE_ROOT = "$$STAT__DBDATA";
  const cache = /* @__PURE__ */ new Map();
  const knownKeys = /* @__PURE__ */ new Set();
  function fullKey(key) {
    const appid = "__UNI__3D45D5E";
    return `${NAMESPACE_ROOT}:${appid}:${key}`;
  }
  function getUni$a() {
    const raw = resolveUniRuntime();
    const u = raw != null && typeof raw === "object" ? raw : void 0;
    if (!u || typeof u.getStorageSync !== "function") {
      throw new Error("[uni统计 2.0] uni storage API is not available");
    }
    return u;
  }
  function get(key) {
    const fk = fullKey(key);
    if (cache.has(fk))
      return cache.get(fk);
    try {
      const raw = getUni$a().getStorageSync(fk);
      if (raw === "" || raw === null || raw === void 0) {
        cache.set(fk, void 0);
        return void 0;
      }
      cache.set(fk, raw);
      knownKeys.add(fk);
      return raw;
    } catch (_a2) {
      return void 0;
    }
  }
  function safeRead(key) {
    const fk = fullKey(key);
    if (cache.has(fk))
      return { ok: true, value: cache.get(fk) };
    try {
      const raw = getUni$a().getStorageSync(fk);
      if (raw === "" || raw === null || raw === void 0) {
        cache.set(fk, void 0);
        return { ok: true, value: void 0 };
      }
      cache.set(fk, raw);
      knownKeys.add(fk);
      return { ok: true, value: raw };
    } catch (_a2) {
      return { ok: false, value: void 0 };
    }
  }
  function set(key, value) {
    const fk = fullKey(key);
    if (value === void 0) {
      remove(key);
      return;
    }
    cache.set(fk, value);
    knownKeys.add(fk);
    try {
      getUni$a().setStorageSync(fk, value);
    } catch (_a2) {
    }
  }
  function remove(key) {
    const fk = fullKey(key);
    cache.set(fk, void 0);
    try {
      getUni$a().removeStorageSync(fk);
    } catch (_a2) {
    }
  }
  function batchGet(keys) {
    const out = {};
    for (const k of keys)
      out[k] = get(k);
    return out;
  }
  function batchSet(entries) {
    for (const k of Object.keys(entries))
      set(k, entries[k]);
  }
  function clearNamespace() {
    let uni2;
    try {
      uni2 = getUni$a();
    } catch (_a2) {
    }
    for (const fk of Array.from(knownKeys)) {
      try {
        uni2 === null || uni2 === void 0 ? void 0 : uni2.removeStorageSync(fk);
      } catch (_b2) {
      }
      cache.set(fk, void 0);
    }
    knownKeys.clear();
  }
  function __resetCache() {
    cache.clear();
    knownKeys.clear();
  }
  const storage = {
    get,
    set,
    remove,
    safeRead,
    batchGet,
    batchSet,
    clearNamespace,
    __resetCache
  };
  const KEY_FVTS = "visit:fvts";
  const KEY_LVTS = "visit:lvts";
  const KEY_TVC = "visit:tvc";
  const EMPTY_SNAPSHOT = {
    fvts: 0,
    lvts: 0,
    tvc: 0,
    isNewUser: true,
    degraded: false
  };
  let loaded = null;
  let pending = null;
  let pendingRenewal = null;
  let committed = null;
  let lastBuilt = null;
  let buildCalledInProcess = false;
  function toNum(v) {
    if (typeof v === "number" && Number.isFinite(v) && v >= 0)
      return v;
    if (typeof v === "string" && v.length > 0) {
      const n2 = Number(v);
      if (Number.isFinite(n2) && n2 >= 0)
        return n2;
    }
    return 0;
  }
  function isLikelyFreshDevice(snap) {
    return snap.fvts === 0 && snap.lvts === 0 && snap.tvc === 0;
  }
  function isTrustworthyNewUser(snap) {
    if (!snap.isNewUser)
      return false;
    return !snap.degraded || isLikelyFreshDevice(snap);
  }
  function loadVisitSnapshot() {
    const fvtsR = storage.safeRead(KEY_FVTS);
    const lvtsR = storage.safeRead(KEY_LVTS);
    const tvcR = storage.safeRead(KEY_TVC);
    const degraded = !fvtsR.ok || !lvtsR.ok || !tvcR.ok;
    const fvts = toNum(fvtsR.value);
    const lvts = toNum(lvtsR.value);
    const tvc = toNum(tvcR.value);
    const snapshot = {
      fvts,
      lvts,
      tvc,
      isNewUser: lvts === 0,
      degraded
    };
    if (degraded) {
      const likelyFresh = fvts === 0 && lvts === 0 && tvc === 0 && snapshot.isNewUser;
      if (!likelyFresh) {
        logger.warn("[uni统计 2.0] visit snapshot degraded; some storage keys read failed");
      }
    }
    loaded = snapshot;
    return snapshot;
  }
  function ensureLoaded() {
    if (!loaded)
      loaded = EMPTY_SNAPSHOT;
    return loaded;
  }
  function persistNewUserBaseline(now2) {
    storage.set(KEY_FVTS, now2);
    storage.set(KEY_LVTS, now2);
    storage.set(KEY_TVC, 1);
    const baseline = {
      fvts: now2,
      lvts: now2,
      tvc: 1,
      isNewUser: false,
      degraded: false
    };
    loaded = baseline;
    committed = baseline;
  }
  function buildVisitFields(now2) {
    const snap = ensureLoaded();
    if (buildCalledInProcess && lastBuilt) {
      logger.warn("[uni统计 2.0] buildVisitFields() called twice in same process; returning cached fields");
      return Object.assign({}, lastBuilt);
    }
    buildCalledInProcess = true;
    if (isTrustworthyNewUser(snap)) {
      pending = { fvts: now2, lvts: 0, tvc: 1, now: now2 };
      persistNewUserBaseline(now2);
    } else if (snap.isNewUser) {
      logger.warn("[uni统计 2.0] visit degraded: lvts 读取失败但检测到历史数据，按老用户处理以避免新增虚高");
      const fvts = snap.fvts > 0 ? snap.fvts : now2;
      pending = { fvts, lvts: fvts, tvc: snap.tvc + 1, now: now2 };
    } else {
      pending = {
        fvts: snap.fvts,
        lvts: snap.lvts,
        tvc: snap.tvc + 1,
        now: now2
      };
    }
    lastBuilt = { fvts: pending.fvts, lvts: pending.lvts, tvc: pending.tvc };
    return Object.assign({}, lastBuilt);
  }
  function buildVisitFieldsForSessionRenewal(now2) {
    let fvts;
    let lvts;
    let tvc;
    if (committed) {
      fvts = committed.fvts;
      lvts = committed.lvts;
      tvc = committed.tvc + 1;
    } else if (lastBuilt) {
      fvts = lastBuilt.fvts;
      lvts = lastBuilt.lvts !== 0 ? lastBuilt.lvts : lastBuilt.fvts;
      tvc = lastBuilt.tvc;
    } else {
      const snap = ensureLoaded();
      if (isTrustworthyNewUser(snap)) {
        fvts = now2;
        lvts = 0;
        tvc = 1;
        persistNewUserBaseline(now2);
      } else if (snap.isNewUser) {
        fvts = snap.fvts > 0 ? snap.fvts : now2;
        lvts = fvts;
        tvc = snap.tvc + 1;
      } else {
        fvts = snap.fvts;
        lvts = snap.lvts;
        tvc = snap.tvc + 1;
      }
    }
    pendingRenewal = { fvts, lvts, tvc, now: now2 };
    return { fvts, lvts, tvc };
  }
  function commitVisitOnAck(now2) {
    if (pending) {
      const snap = ensureLoaded();
      const newFvts2 = snap.fvts === 0 ? now2 : snap.fvts;
      const newLvts2 = now2;
      const newTvc2 = pending.tvc;
      storage.set(KEY_FVTS, newFvts2);
      storage.set(KEY_LVTS, newLvts2);
      storage.set(KEY_TVC, newTvc2);
      committed = {
        fvts: newFvts2,
        lvts: newLvts2,
        tvc: newTvc2,
        isNewUser: false,
        degraded: false
      };
      loaded = committed;
      pending = null;
      return;
    }
    if (!pendingRenewal)
      return;
    const newFvts = pendingRenewal.fvts;
    const newLvts = now2;
    const newTvc = pendingRenewal.tvc;
    storage.set(KEY_FVTS, newFvts);
    storage.set(KEY_LVTS, newLvts);
    storage.set(KEY_TVC, newTvc);
    committed = {
      fvts: newFvts,
      lvts: newLvts,
      tvc: newTvc,
      isNewUser: false,
      degraded: false
    };
    loaded = committed;
    pendingRenewal = null;
  }
  function rollbackPendingVisit() {
    pending = null;
    pendingRenewal = null;
  }
  const KEY_ENTRY = "session:entryRoute";
  let cached$3;
  let entryDeparted = false;
  function markEntryPage(route) {
    if (!route)
      return;
    const existing = getEntryRoute();
    if (existing)
      return;
    storage.set(KEY_ENTRY, route);
    cached$3 = route;
  }
  function getEntryRoute() {
    if (cached$3 !== void 0)
      return cached$3 || void 0;
    const r = storage.safeRead(KEY_ENTRY);
    if (!r.ok)
      return void 0;
    if (typeof r.value === "string" && r.value.length > 0) {
      cached$3 = r.value;
      return r.value;
    }
    cached$3 = "";
    return void 0;
  }
  function isEntry(route) {
    if (!route)
      return false;
    const entry = getEntryRoute();
    return entry === route;
  }
  function isEntryForIey(route) {
    if (entryDeparted)
      return false;
    return isEntry(route);
  }
  function markEntryDeparted() {
    entryDeparted = true;
  }
  function clearEntry() {
    cached$3 = "";
    entryDeparted = false;
    storage.remove(KEY_ENTRY);
  }
  let titleMapCache;
  function getVue3TitleMap() {
    if (titleMapCache)
      return titleMapCache;
    titleMapCache = {};
    try {
      const raw = '{"pages/home/home":"Shopper","pages/category/category":"分类","pages/cart/cart":"购物车","pages/user/user":"我的","pages/login/login":"登录","pages/register/register":"注册","pagesA/product/list":"商品列表","pagesA/product/detail":"商品详情","pagesA/product/search":"搜索","pagesB/order/confirm":"确认订单","pagesB/order/pay":"确认支付","pagesB/order/list":"我的订单","pagesB/order/detail":"订单详情","pagesC/user/address/list":"收货地址","pagesC/user/profile":"个人信息","pagesC/user/coupon/list":"我的优惠券","pagesD/seller/index":"商家中心","pagesD/seller/shop":"店铺管理","pagesD/seller/product-list":"商品管理","pagesD/seller/product-edit":"编辑商品","pagesD/seller/orders":"订单管理","pagesD/seller/promotions":"营销活动","pagesD/seller/finance":"财务中心","pagesE/admin/index":"管理后台","pagesE/admin/products":"商品管理","pagesE/admin/orders":"订单管理","pagesE/admin/users":"用户管理"}';
      if (typeof raw !== "string" || !raw)
        ;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        titleMapCache = parsed;
      }
    } catch (_a2) {
      titleMapCache = {};
    }
    return titleMapCache;
  }
  function getTitleMap() {
    let map = {};
    map = getVue3TitleMap();
    return map;
  }
  function getPagesJsonNavigationTitle(routePath) {
    if (!routePath || typeof routePath !== "string")
      return "";
    const pathOnly = routePath.split("?")[0].trim();
    if (!pathOnly)
      return "";
    const map = getTitleMap();
    let result = "";
    const keys = [pathOnly];
    if (pathOnly.startsWith("/")) {
      keys.push(pathOnly.slice(1));
    } else {
      keys.push(`/${pathOnly}`);
    }
    for (const k of keys) {
      const v = map[k];
      if (typeof v === "string" && v.length > 0) {
        result = v;
        break;
      }
    }
    return result;
  }
  const state$2 = { page: "", config: "", report: "" };
  function setPageTitle(title) {
    state$2.page = typeof title === "string" ? title : "";
  }
  function setConfigTitle(title) {
    state$2.config = typeof title === "string" ? title : "";
  }
  function setReportTitle(title) {
    state$2.report = typeof title === "string" ? title : "";
  }
  function getCurrentTitle() {
    return { ttn: state$2.page, ttpj: state$2.config, ttc: state$2.report };
  }
  function clearPageTitle() {
    state$2.page = "";
  }
  function nowMs() {
    return Date.now();
  }
  function nowSec() {
    return Math.floor(Date.now() / 1e3);
  }
  function clampUrlrefStaySec(deltaSec) {
    const d = deltaSec > 0 ? deltaSec : 0;
    return d < 1 ? 1 : d;
  }
  function normalizeStatOsP(info) {
    var _a2, _b2, _c, _d, _e;
    const fromToken = (raw) => {
      const s2 = raw.toLowerCase().trim();
      if (!s2)
        return "";
      if (s2 === "devtools")
        return "";
      if (s2 === "android")
        return "android";
      if (s2 === "ios" || s2 === "iphone")
        return "ios";
      if (s2.includes("android"))
        return "android";
      if (s2.includes("iphone") || s2 === "iphone os" || /\bios\b/.test(s2))
        return "ios";
      if (s2.includes("harmony") || s2 === "ohos" || s2 === "openharmony")
        return "harmonyos";
      if (s2.includes("windows") || s2 === "windows_nt")
        return "windows";
      if (s2 === "mac" || s2 === "darwin" || s2.includes("mac os") || s2 === "macos")
        return "macos";
      if (s2.includes("linux") && !s2.includes("android"))
        return "linux";
      return "";
    };
    const p0 = fromToken((_a2 = info.platform) !== null && _a2 !== void 0 ? _a2 : "");
    if (p0)
      return p0;
    const p1 = fromToken((_b2 = info.osName) !== null && _b2 !== void 0 ? _b2 : "");
    if (p1)
      return p1;
    const sys = ((_c = info.system) !== null && _c !== void 0 ? _c : "").toLowerCase();
    if (sys.includes("android"))
      return "android";
    if (sys.includes("iphone") || /\bios\b/.test(sys))
      return "ios";
    if (sys.includes("harmony") || sys.includes("ohos"))
      return "harmonyos";
    if (sys.includes("windows"))
      return "windows";
    if (sys.includes("mac os") || sys.includes("darwin"))
      return "macos";
    if (sys.includes("linux"))
      return "linux";
    const plus2 = getGlobalObject().plus;
    const p2 = fromToken((_e = (_d = plus2 === null || plus2 === void 0 ? void 0 : plus2.os) === null || _d === void 0 ? void 0 : _d.name) !== null && _e !== void 0 ? _e : "");
    if (p2)
      return p2;
    return "";
  }
  function uniPlatformMpAliRaw() {
    const parts = ["y", "a", "p", "mp-ali"];
    return [...parts].reverse().join("");
  }
  const PLATFORM_MAP = {
    app: "n",
    "app-plus": "n",
    "app-harmony": "n",
    "mp-harmony": "mhm",
    h5: "h5",
    "mp-weixin": "wx",
    [uniPlatformMpAliRaw()]: "ali",
    "mp-baidu": "bd",
    "mp-toutiao": "tt",
    "mp-qq": "qq",
    "mp-kuaishou": "ks",
    "mp-lark": "lark",
    "mp-xhs": "xhs",
    "mp-jd": "jd",
    "quickapp-native": "qn",
    "quickapp-webview": "qw"
  };
  function getRawPlatform() {
    var _a2;
    return (_a2 = "app") !== null && _a2 !== void 0 ? _a2 : "";
  }
  function getPlatform() {
    var _a2;
    const raw = getRawPlatform();
    const mapped = PLATFORM_MAP[raw];
    if (!mapped)
      return "unknown";
    if (mapped === "ali") {
      const my = getGlobalObject().my;
      if (((_a2 = my === null || my === void 0 ? void 0 : my.env) === null || _a2 === void 0 ? void 0 : _a2.clientName) === "dingtalk")
        return "dt";
      return "ali";
    }
    return mapped;
  }
  function isApp() {
    const raw = getRawPlatform();
    return raw === "app" || raw === "app-plus" || raw === "app-harmony";
  }
  function isMp() {
    return getRawPlatform().startsWith("mp-");
  }
  function isH5() {
    return getRawPlatform() === "h5";
  }
  function isNvue() {
    return Boolean(getGlobalObject().__NVUE__);
  }
  const STORAGE_KEY_UUID = "device:uuid";
  const WEB_UUID_KEY = "__DC_STAT_UUID";
  let cachedUuid = null;
  function preferGetDeviceInfoDeviceIdFirst() {
    if (isApp() || isH5())
      return true;
    return getRawPlatform() === "mp-weixin";
  }
  function readSysDeviceId() {
    const root = resolveUniRuntime();
    const u = root != null && typeof root === "object" ? root : void 0;
    if (!u || typeof u.getSystemInfoSync !== "function")
      return "";
    return tryRun(() => {
      var _a2;
      return (_a2 = u.getSystemInfoSync().deviceId) !== null && _a2 !== void 0 ? _a2 : "";
    }, "");
  }
  function readGetDeviceInfoDeviceId() {
    const root = resolveUniRuntime();
    const u = root != null && typeof root === "object" ? root : void 0;
    if (!u || typeof u.getDeviceInfo !== "function")
      return "";
    return tryRun(() => {
      var _a2;
      return (_a2 = u.getDeviceInfo().deviceId) !== null && _a2 !== void 0 ? _a2 : "";
    }, "");
  }
  function generateAnonUuid() {
    const ms = nowMs();
    const rnd = Math.floor(Math.random() * 1e6).toString().padStart(6, "0");
    return `${ms}${rnd}`;
  }
  function persistUuid(uuid) {
    tryRun(() => storage.set(STORAGE_KEY_UUID, uuid), void 0);
  }
  function getWebLocalStorage() {
    return tryRun(() => {
      const g = getGlobalObject();
      if (g.navigator && g.navigator.cookieEnabled === false)
        return void 0;
      const ls = g.localStorage;
      if (ls && typeof ls.getItem === "function" && typeof ls.setItem === "function") {
        return ls;
      }
      return void 0;
    }, void 0);
  }
  function readWebDeviceId() {
    const ls = getWebLocalStorage();
    if (!ls)
      return "";
    return tryRun(() => {
      const v = ls.getItem(WEB_UUID_KEY);
      return typeof v === "string" ? v : "";
    }, "");
  }
  function writeWebDeviceId(uuid) {
    const ls = getWebLocalStorage();
    if (!ls)
      return;
    tryRun(() => ls.setItem(WEB_UUID_KEY, uuid), void 0);
  }
  function resolveDeviceIdFromUni() {
    if (preferGetDeviceInfoDeviceIdFirst()) {
      const fromDeviceInfo = readGetDeviceInfoDeviceId();
      if (fromDeviceInfo)
        return fromDeviceInfo;
    }
    return readSysDeviceId();
  }
  function getUuid() {
    if (cachedUuid)
      return cachedUuid;
    if (isH5()) {
      const fromWeb = readWebDeviceId();
      if (fromWeb) {
        cachedUuid = fromWeb;
        return cachedUuid;
      }
    }
    const fromDevice = resolveDeviceIdFromUni();
    if (fromDevice) {
      persistUuid(fromDevice);
      if (isH5())
        writeWebDeviceId(fromDevice);
      cachedUuid = fromDevice;
      return cachedUuid;
    }
    const storedRead = storage.safeRead(STORAGE_KEY_UUID);
    if (storedRead.ok) {
      const stored = storedRead.value;
      if (typeof stored === "string" && stored.length > 0) {
        if (stored.startsWith("device-anon-")) {
          const upgraded = generateAnonUuid();
          persistUuid(upgraded);
          if (isH5())
            writeWebDeviceId(upgraded);
          cachedUuid = upgraded;
          return cachedUuid;
        }
        cachedUuid = stored;
        return cachedUuid;
      }
      const generated = generateAnonUuid();
      persistUuid(generated);
      if (isH5())
        writeWebDeviceId(generated);
      cachedUuid = generated;
      return cachedUuid;
    }
    const ephemeral = generateAnonUuid();
    if (isH5()) {
      writeWebDeviceId(ephemeral);
      cachedUuid = ephemeral;
      return cachedUuid;
    }
    return ephemeral;
  }
  const SUFFIX_HEAD_LEN = 8;
  const SUFFIX_TAIL_LEN = 4;
  function randomPart(len) {
    const r = Math.random().toString(36).slice(2, 2 + len);
    return r.length >= len ? r : r.padEnd(len, "0");
  }
  function sessionInstanceSuffix() {
    return `${randomPart(SUFFIX_HEAD_LEN)}-${randomPart(SUFFIX_TAIL_LEN)}`;
  }
  function anonNumericBody() {
    const ms = nowMs();
    const rnd = Math.floor(Math.random() * 1e6).toString().padStart(6, "0");
    return `${ms}${rnd}`;
  }
  function genSid(uuid) {
    if (uuid && uuid.length > 0) {
      return `${uuid}-${sessionInstanceSuffix()}`;
    }
    return `${anonNumericBody()}-${sessionInstanceSuffix()}`;
  }
  const KEY_SID = "session:id";
  const KEY_SST = "session:start";
  const KEY_SCT = "session:sct";
  const KEY_SEQ = "session:seq";
  const KEY_LAST_ACTIVE = "session:lastActive";
  const KEY_BG_TS = "session:bgTs";
  const KEY_LAST_SCENE = "session:lastScene";
  const DEFAULT_CONFIG = {
    backgroundTimeoutSec: 300,
    pageInactiveTimeoutSec: 1800
  };
  let config$1 = Object.assign({}, DEFAULT_CONFIG);
  let cached$2 = null;
  function configure$1(c) {
    config$1 = Object.assign({}, DEFAULT_CONFIG, c);
  }
  function readNum(key) {
    const r = storage.safeRead(key);
    if (!r.ok)
      return 0;
    const v = r.value;
    if (typeof v === "number" && Number.isFinite(v) && v >= 0)
      return v;
    if (typeof v === "string" && v.length > 0) {
      const n2 = Number(v);
      if (Number.isFinite(n2) && n2 >= 0)
        return n2;
    }
    return 0;
  }
  function readStr(key) {
    const r = storage.safeRead(key);
    if (!r.ok)
      return "";
    return typeof r.value === "string" ? r.value : "";
  }
  function elapsedNonNeg(now2, from) {
    const diff = now2 - from;
    return diff > 0 ? diff : 0;
  }
  function loadFromStorage() {
    const sid = readStr(KEY_SID);
    if (!sid)
      return null;
    return {
      sid,
      sst: readNum(KEY_SST),
      sct: readNum(KEY_SCT) || CST.ColdLaunch,
      seq: readNum(KEY_SEQ),
      lastActive: readNum(KEY_LAST_ACTIVE),
      bgTs: readNum(KEY_BG_TS),
      lastScene: readStr(KEY_LAST_SCENE)
    };
  }
  function ensureCache() {
    if (cached$2 !== null)
      return cached$2;
    cached$2 = loadFromStorage();
    return cached$2;
  }
  function createNew(now2, sct, scene) {
    const sid = genSid(getUuid());
    const next = {
      sid,
      sst: now2,
      sct,
      seq: 0,
      lastActive: now2,
      bgTs: 0,
      lastScene: scene
    };
    storage.set(KEY_SID, sid);
    storage.set(KEY_SST, now2);
    storage.set(KEY_SCT, sct);
    storage.set(KEY_SEQ, 0);
    storage.set(KEY_LAST_ACTIVE, now2);
    storage.set(KEY_BG_TS, 0);
    storage.set(KEY_LAST_SCENE, scene);
    cached$2 = next;
    return next;
  }
  function ensureSession(t, ctx) {
    const { now: now2, scene = "" } = ctx;
    const snap = ensureCache();
    if (t === "cold_launch") {
      const created = createNew(now2, CST.ColdLaunch, scene);
      return { snapshot: created, isNew: true, cst: CST.ColdLaunch };
    }
    if (!snap) {
      const created = createNew(now2, CST.ColdLaunch, scene);
      return { snapshot: created, isNew: true, cst: CST.ColdLaunch };
    }
    if (t === "app_show") {
      const enterCandidates = [];
      if (ctx.backgroundEnteredAt && ctx.backgroundEnteredAt > 0) {
        enterCandidates.push(ctx.backgroundEnteredAt);
      }
      if (snap.bgTs > 0) {
        enterCandidates.push(snap.bgTs);
      }
      const enterTs = enterCandidates.length > 0 ? Math.min(...enterCandidates) : 0;
      const elapsed2 = enterTs > 0 ? elapsedNonNeg(now2, enterTs) : elapsedNonNeg(now2, snap.lastActive);
      const sceneChanged = !!scene && !!snap.lastScene && scene !== snap.lastScene;
      const fromBackground = enterTs > 0;
      if (sceneChanged || fromBackground && elapsed2 >= config$1.backgroundTimeoutSec) {
        const created = createNew(now2, CST.BackgroundTimeout, scene);
        return { snapshot: created, isNew: true, cst: CST.BackgroundTimeout };
      }
      touch(now2);
      storage.set(KEY_BG_TS, 0);
      if (cached$2)
        cached$2.bgTs = 0;
      return { snapshot: cached$2, isNew: false, cst: 0 };
    }
    if (t === "wx_scene_changed") {
      if (scene && scene !== snap.lastScene) {
        const created = createNew(now2, CST.BackgroundTimeout, scene);
        return { snapshot: created, isNew: true, cst: CST.BackgroundTimeout };
      }
      return { snapshot: snap, isNew: false, cst: 0 };
    }
    const elapsed = elapsedNonNeg(now2, snap.lastActive);
    if (elapsed >= config$1.pageInactiveTimeoutSec) {
      const created = createNew(now2, CST.PageInactiveTimeout, scene || snap.lastScene);
      return { snapshot: created, isNew: true, cst: CST.PageInactiveTimeout };
    }
    touch(now2);
    return { snapshot: cached$2, isNew: false, cst: 0 };
  }
  function markBackground(now2) {
    if (!cached$2)
      cached$2 = loadFromStorage();
    if (!cached$2)
      return;
    storage.set(KEY_BG_TS, now2);
    cached$2.bgTs = now2;
  }
  function touch(now2) {
    if (!cached$2)
      cached$2 = loadFromStorage();
    if (!cached$2)
      return;
    storage.set(KEY_LAST_ACTIVE, now2);
    cached$2.lastActive = now2;
  }
  function nextSeq() {
    if (!cached$2)
      cached$2 = loadFromStorage();
    if (!cached$2)
      return 0;
    const next = cached$2.seq + 1;
    cached$2.seq = next;
    storage.set(KEY_SEQ, next);
    return next;
  }
  function getSnapshot() {
    return ensureCache();
  }
  function syncLastScene(scene) {
    if (!scene)
      return;
    if (!cached$2)
      cached$2 = loadFromStorage();
    if (!cached$2)
      return;
    storage.set(KEY_LAST_SCENE, scene);
    cached$2.lastScene = scene;
  }
  function getPageVmType(vm) {
    var _a2, _b2, _c, _d, _e, _f, _g, _h;
    if (!vm)
      return null;
    const internalMpType = (_c = (_b2 = (_a2 = vm.$) === null || _a2 === void 0 ? void 0 : _a2.type) === null || _b2 === void 0 ? void 0 : _b2.mpType) !== null && _c !== void 0 ? _c : (_d = vm.type) === null || _d === void 0 ? void 0 : _d.mpType;
    if (vm.mpType === "page" || vm.$mpType === "page" || ((_e = vm.$mp) === null || _e === void 0 ? void 0 : _e.mpType) === "page" || ((_f = vm.$options) === null || _f === void 0 ? void 0 : _f.mpType) === "page" || internalMpType === "page") {
      return "page";
    }
    if (vm.mpType === "app" || vm.$mpType === "app" || ((_g = vm.$mp) === null || _g === void 0 ? void 0 : _g.mpType) === "app" || ((_h = vm.$options) === null || _h === void 0 ? void 0 : _h.mpType) === "app" || internalMpType === "app") {
      return "app";
    }
    return null;
  }
  function getTopPageVm() {
    var _a2;
    const fn = getGlobalObject().getCurrentPages;
    if (typeof fn !== "function")
      return void 0;
    const pages = tryRun(() => fn(), []) || [];
    if (!Array.isArray(pages) || pages.length === 0)
      return void 0;
    const top = pages[pages.length - 1];
    return (_a2 = top === null || top === void 0 ? void 0 : top.$vm) !== null && _a2 !== void 0 ? _a2 : top;
  }
  function getCurrentRoute(pageVm) {
    var _a2, _b2, _c, _d, _e, _f, _g, _h, _j, _k, _l;
    const vm = pageVm !== null && pageVm !== void 0 ? pageVm : getTopPageVm();
    if (!vm)
      return "";
    if (getPlatform() === "bd") {
      const r = (_e = (_c = (_b2 = (_a2 = vm.$mp) === null || _a2 === void 0 ? void 0 : _a2.page) === null || _b2 === void 0 ? void 0 : _b2.is) !== null && _c !== void 0 ? _c : (_d = vm.$scope) === null || _d === void 0 ? void 0 : _d.is) !== null && _e !== void 0 ? _e : "";
      if (r)
        return r;
    }
    return (_l = (_h = (_f = vm.route) !== null && _f !== void 0 ? _f : (_g = vm.$scope) === null || _g === void 0 ? void 0 : _g.route) !== null && _h !== void 0 ? _h : (_k = (_j = vm.$mp) === null || _j === void 0 ? void 0 : _j.page) === null || _k === void 0 ? void 0 : _k.route) !== null && _l !== void 0 ? _l : "";
  }
  function getCurrentRouteWithQuery(pageVm) {
    var _a2, _b2;
    const vm = pageVm !== null && pageVm !== void 0 ? pageVm : getTopPageVm();
    if (!vm)
      return "";
    const page = (_a2 = vm.$page) !== null && _a2 !== void 0 ? _a2 : (_b2 = vm.$scope) === null || _b2 === void 0 ? void 0 : _b2.$page;
    if (page) {
      if (page.fullPath && page.fullPath !== "/")
        return page.fullPath;
      if (page.route)
        return page.route;
    }
    return getCurrentRoute(vm);
  }
  function getUni$9() {
    const u = resolveUniRuntime();
    return u != null && typeof u === "object" ? u : void 0;
  }
  function getLaunchScene(override) {
    if (override !== void 0 && override !== null && override !== "") {
      return String(override);
    }
    const u = getUni$9();
    if (typeof (u === null || u === void 0 ? void 0 : u.getLaunchOptionsSync) !== "function")
      return "";
    if (!isMp())
      return "";
    return tryRun(() => {
      const opts = u.getLaunchOptionsSync();
      const scene = opts === null || opts === void 0 ? void 0 : opts.scene;
      return scene === void 0 || scene === null ? "" : String(scene);
    }, "");
  }
  function getUni$8() {
    const u = resolveUniRuntime();
    return u != null && typeof u === "object" ? u : void 0;
  }
  function getPushClientId(opts = {}) {
    const { enabled = false, timeoutMs = 3e3 } = opts;
    return new Promise((resolve) => {
      if (!enabled) {
        resolve({ ok: false, cid: "", reason: "disabled" });
        return;
      }
      const u = getUni$8();
      if (!u || typeof u.getPushClientId !== "function") {
        resolve({ ok: false, cid: "", reason: "unsupported" });
        return;
      }
      let settled = false;
      const finish = (r) => {
        if (settled)
          return;
        settled = true;
        resolve(r);
      };
      const timer = setTimeout(() => finish({ ok: false, cid: "", reason: "timeout" }), timeoutMs);
      tryRun(() => u.getPushClientId({
        success: (res) => {
          clearTimeout(timer);
          const cid = typeof (res === null || res === void 0 ? void 0 : res.cid) === "string" ? res.cid : "";
          if (!cid) {
            finish({ ok: false, cid: "", reason: "fail" });
            return;
          }
          finish({ ok: true, cid });
        },
        fail: () => {
          clearTimeout(timer);
          finish({ ok: false, cid: "", reason: "fail" });
        }
      }), void 0);
    });
  }
  const EMPTY_TITLE_SNAP = { ttn: "", ttpj: "", ttc: "" };
  const state$1 = {
    lastRoute: "",
    lastRouteFull: "",
    beforeLastRoute: "",
    beforeLastRouteFull: "",
    lastRouteEnterTime: 0,
    lastPageTitleSnap: Object.assign({}, EMPTY_TITLE_SNAP),
    lastIey: false,
    prevIey: false,
    isHide: false,
    wasBackgrounded: false,
    pendingBackgroundResume: false,
    backgroundEnteredAt: 0,
    suppressNextPageLogAfterResume: false,
    backgroundResumeLt1At: 0
  };
  const BACKGROUND_RESUME_DEBOUNCE_SEC = 1;
  const BACKGROUND_RESUME_LT1_DEDUP_SEC = 3;
  const PAGE_APP_HIDE_DEFER_MS = 120;
  let pageAppHideDeferTimer;
  function shouldEarlyConsumeBackgroundResumeInMixin() {
    return !shouldBindUniAppLifecycle();
  }
  function markBackgroundResumeLt1Emitted(now2) {
    state$1.backgroundResumeLt1At = now2;
  }
  function shouldSkipDuplicateBackgroundResumeLt1(now2) {
    return state$1.backgroundResumeLt1At > 0 && now2 - state$1.backgroundResumeLt1At <= BACKGROUND_RESUME_LT1_DEDUP_SEC;
  }
  function cancelPageAppHideDefer() {
    if (pageAppHideDeferTimer !== void 0) {
      clearTimeout(pageAppHideDeferTimer);
      pageAppHideDeferTimer = void 0;
    }
  }
  function tryAppHideFromPageOnHideWhenH5Hidden(app, opts) {
    var _a2;
    if (!isH5())
      return;
    if (state$1.pendingBackgroundResume)
      return;
    const vis = (_a2 = globalThis.document) === null || _a2 === void 0 ? void 0 : _a2.visibilityState;
    if (vis === "hidden") {
      handleAppHide(app, opts);
    }
  }
  function tryAppHideFromPageOnHideWhenMpDefer(app, opts) {
    if (isH5())
      return;
    if (state$1.pendingBackgroundResume)
      return;
    cancelPageAppHideDefer();
    pageAppHideDeferTimer = setTimeout(() => {
      pageAppHideDeferTimer = void 0;
      if (state$1.pendingBackgroundResume)
        return;
      handleAppHide(app, opts);
    }, PAGE_APP_HIDE_DEFER_MS);
  }
  function tryVue3AppHideFromPageOnHide(app, opts) {
    if (state$1.pendingBackgroundResume)
      return;
    if (isH5()) {
      tryAppHideFromPageOnHideWhenH5Hidden(app, opts);
      return;
    }
    tryAppHideFromPageOnHideWhenMpDefer(app, opts);
  }
  function safeCollector(app) {
    return app.getCollector();
  }
  function normalizePathForEntryMark(raw) {
    var _a2;
    if (!raw || typeof raw !== "string")
      return "";
    const noQuery = (_a2 = raw.split("?")[0]) !== null && _a2 !== void 0 ? _a2 : "";
    return noQuery.startsWith("/") ? noQuery.slice(1) : noQuery;
  }
  function reportNewSession(c, _cst, scene, now2, attachVisit, url = "") {
    let visit;
    if (attachVisit && !firstVisitEmittedInProcess) {
      firstVisitEmittedInProcess = true;
      visit = tryRun(() => buildVisitFields(now2), void 0);
    } else {
      visit = tryRun(() => buildVisitFieldsForSessionRenewal(now2), void 0);
    }
    const payload = {
      lt: LT.Launch,
      t: now2,
      sc: scene,
      visit
    };
    if (url)
      payload.url = url;
    c.report(payload);
  }
  let firstVisitEmittedInProcess = false;
  let titleSnapGeneration = 0;
  function scheduleDeferredTitleSnapshot() {
    const gen = titleSnapGeneration;
    const run = typeof queueMicrotask === "function" ? queueMicrotask : (fn) => {
      void Promise.resolve().then(fn);
    };
    run(() => {
      tryRun(() => {
        if (gen !== titleSnapGeneration)
          return;
        state$1.lastPageTitleSnap = Object.assign({}, getCurrentTitle());
      }, void 0);
    });
  }
  function handleLaunch(app, options = {}, opts = {}) {
    const c = safeCollector(app);
    if (!c)
      return;
    const now2 = nowSec();
    const scene = tryRun(() => getLaunchScene(options.scene), "");
    const result = tryRun(() => ensureSession("cold_launch", { now: now2, scene }), null);
    if (!result)
      return;
    tryRun(() => clearEntry(), void 0);
    const url = options.path || "";
    const entryKey = normalizePathForEntryMark(url);
    if (entryKey) {
      tryRun(() => markEntryPage(entryKey), void 0);
    }
    reportNewSession(c, result.cst || CST.ColdLaunch, scene, now2, true, url);
    if (opts.enablePush) {
      void getPushClientId({ enabled: true, timeoutMs: opts.pushTimeoutMs }).then((r) => {
        if (!r.ok || !r.cid)
          return;
        const c2 = safeCollector(app);
        if (!c2)
          return;
        c2.report({ lt: LT.Push, cid: r.cid, t: nowSec() });
      }).catch((e) => logger.warn("[uni统计 2.0] push cid fetch failed", e));
    }
  }
  function tryConsumeBackgroundResume(app, options = {}, _opts = {}, _from = "unknown") {
    if (!state$1.pendingBackgroundResume) {
      return false;
    }
    const bgEnterAt = state$1.backgroundEnteredAt;
    if (bgEnterAt <= 0) {
      return false;
    }
    const c = safeCollector(app);
    if (!c) {
      return false;
    }
    const now2 = nowSec();
    const elapsed = now2 - bgEnterAt;
    if (elapsed < BACKGROUND_RESUME_DEBOUNCE_SEC) {
      state$1.suppressNextPageLogAfterResume = true;
      return true;
    }
    state$1.wasBackgrounded = false;
    state$1.suppressNextPageLogAfterResume = true;
    state$1.lastRouteEnterTime = now2;
    const scene = tryRun(() => getLaunchScene(options.scene), "");
    const result = tryRun(() => ensureSession("app_show", {
      now: now2,
      scene,
      backgroundEnteredAt: bgEnterAt
    }), null);
    state$1.pendingBackgroundResume = false;
    state$1.backgroundEnteredAt = 0;
    if (!result || !result.isNew) {
      return true;
    }
    tryRun(() => clearEntry(), void 0);
    const url = options.path || state$1.lastRoute || "";
    const entryKey = normalizePathForEntryMark(url);
    if (entryKey) {
      tryRun(() => markEntryPage(entryKey), void 0);
    }
    reportNewSession(c, result.cst || CST.BackgroundTimeout, scene, now2, false, url);
    markBackgroundResumeLt1Emitted(now2);
    void c.flush(true).catch((e) => logger.warn("[uni统计 2.0] flush after new session (app_show) failed", e));
    return true;
  }
  function handleAppShow(app, options = {}, opts = {}) {
    if (tryConsumeBackgroundResume(app, options, opts, "handleAppShow"))
      return;
    const c = safeCollector(app);
    if (!c)
      return;
    const now2 = nowSec();
    const scene = tryRun(() => getLaunchScene(options.scene), "");
    if (shouldSkipDuplicateBackgroundResumeLt1(now2)) {
      tryRun(() => syncLastScene(scene), void 0);
      return;
    }
    const result = tryRun(() => ensureSession("app_show", { now: now2, scene }), null);
    if (!result || !result.isNew) {
      return;
    }
    tryRun(() => clearEntry(), void 0);
    const url = options.path || state$1.lastRoute || "";
    const entryKey = normalizePathForEntryMark(url);
    if (entryKey) {
      tryRun(() => markEntryPage(entryKey), void 0);
    }
    reportNewSession(c, result.cst || CST.BackgroundTimeout, scene, now2, false, url);
    markBackgroundResumeLt1Emitted(now2);
    void c.flush(true).catch((e) => logger.warn("[uni统计 2.0] flush after new session (app_show) failed", e));
  }
  function handleAppHide(app, opts = {}) {
    if (state$1.pendingBackgroundResume)
      return;
    const c = safeCollector(app);
    if (!c)
      return;
    const now2 = nowSec();
    state$1.wasBackgrounded = true;
    state$1.pendingBackgroundResume = true;
    state$1.backgroundEnteredAt = now2;
    tryRun(() => markBackground(now2), void 0);
    const deltaStay = state$1.lastRouteEnterTime > 0 ? now2 - state$1.lastRouteEnterTime : 0;
    const stayed = clampUrlrefStaySec(deltaStay);
    if (state$1.lastRoute && opts.enablePageLog !== false) {
      const exitedUrl = state$1.lastRouteFull || state$1.lastRoute;
      const ref = state$1.beforeLastRouteFull || state$1.beforeLastRoute || "";
      const snap = state$1.lastPageTitleSnap;
      const payload = {
        lt: LT.Page,
        t: now2,
        url: exitedUrl,
        urlref_ts: stayed,
        iey: state$1.lastIey,
        ppiey: state$1.prevIey,
        ttn: snap.ttn,
        ttpj: snap.ttpj,
        ttc: snap.ttc
      };
      if (ref)
        payload.urlref = ref;
      c.report(payload);
      if (state$1.lastIey) {
        tryRun(() => markEntryDeparted(), void 0);
        state$1.lastIey = false;
      }
    }
    c.report({
      lt: LT.Hide,
      t: now2,
      urlref: state$1.lastRoute,
      urlref_ts: stayed
    });
    void c.flush(true).catch((e) => logger.warn("[uni统计 2.0] flush on hide failed", e));
  }
  function handlePageShow(app, vm, opts = {}) {
    const c = safeCollector(app);
    if (!c)
      return;
    if (state$1.pendingBackgroundResume && shouldEarlyConsumeBackgroundResumeInMixin()) {
      tryConsumeBackgroundResume(app, {}, opts, "handlePageShow");
    }
    const now2 = nowSec();
    const route = tryRun(() => getCurrentRoute(vm), "");
    const url = tryRun(() => getCurrentRouteWithQuery(vm), "") || route;
    if (!route && !url)
      return;
    const result = tryRun(() => ensureSession("page_show", { now: now2 }), null);
    if (!result)
      return;
    tryRun(() => setReportTitle(""), void 0);
    tryRun(() => setConfigTitle(getPagesJsonNavigationTitle(route)), void 0);
    if (result.isNew) {
      tryRun(() => clearEntry(), void 0);
    }
    if (route) {
      tryRun(() => markEntryPage(route), void 0);
    }
    if (result.isNew) {
      reportNewSession(c, result.cst || CST.PageInactiveTimeout, "", now2, false, url);
    }
    const shouldSuppressPageLog = state$1.suppressNextPageLogAfterResume;
    if (state$1.lastRoute && opts.enablePageLog !== false && !shouldSuppressPageLog) {
      const deltaStay = state$1.lastRouteEnterTime > 0 ? now2 - state$1.lastRouteEnterTime : 0;
      const stayed = clampUrlrefStaySec(deltaStay);
      const exitedUrl = state$1.lastRouteFull || state$1.lastRoute;
      const ref = state$1.beforeLastRouteFull || state$1.beforeLastRoute || "";
      const snap = state$1.lastPageTitleSnap;
      const payload = {
        lt: LT.Page,
        t: now2,
        url: exitedUrl,
        urlref_ts: stayed,
        // 离开页是否入口页 / urlref 指向页是否入口页（进入新页前状态尚未被本轮覆盖）。
        iey: state$1.lastIey,
        ppiey: state$1.prevIey
      };
      if (ref)
        payload.urlref = ref;
      payload.ttn = snap.ttn;
      payload.ttpj = snap.ttpj;
      payload.ttc = snap.ttc;
      c.report(payload);
      if (state$1.lastIey) {
        tryRun(() => markEntryDeparted(), void 0);
      }
    }
    state$1.beforeLastRoute = state$1.lastRoute;
    state$1.beforeLastRouteFull = state$1.lastRouteFull;
    state$1.prevIey = state$1.lastIey;
    state$1.lastIey = !!route && tryRun(() => isEntryForIey(route), false);
    state$1.lastRoute = route;
    state$1.lastRouteFull = url;
    state$1.lastRouteEnterTime = now2;
    state$1.suppressNextPageLogAfterResume = false;
    scheduleDeferredTitleSnapshot();
    state$1.isHide = false;
    if (result.isNew) {
      void c.flush(true).catch((e) => logger.warn("[uni统计 2.0] flush after new session (page_show) failed", e));
    }
  }
  function handlePageHide(app, _vm) {
    const c = safeCollector(app);
    if (!c)
      return;
    state$1.isHide = true;
    titleSnapGeneration++;
    state$1.lastPageTitleSnap = Object.assign({}, getCurrentTitle());
    tryRun(() => clearPageTitle(), void 0);
  }
  const rethrownErrors = typeof WeakSet === "function" ? /* @__PURE__ */ new WeakSet() : (
    // 极端环境降级：has=false 永不命中，add=noop；本模块只用 has/add 两个方法，
    // 其它方法（delete / [Symbol.toStringTag]）调用方不依赖，类型断言即可。
    {
      has: () => false,
      add: () => rethrownErrors
    }
  );
  function handleError(app, e) {
    const isObj = typeof e === "object" && e !== null;
    if (isObj && rethrownErrors.has(e))
      return;
    if (isObj)
      rethrownErrors.add(e);
    try {
      app.reportError(e);
    } catch (err) {
      logger.warn("[uni统计 2.0] handleError failed", err);
    }
    if (isMp()) {
      return;
    }
    tryRun(() => {
      setTimeout(() => {
        throw e;
      }, 0);
    }, void 0);
  }
  function getUni$7() {
    const u = resolveUniRuntime();
    return u != null && typeof u === "object" ? u : void 0;
  }
  function shouldMixinDispatchAppLifecycle() {
    let result = isH5() || getPlatform() === "n" || isNvue();
    result = isH5() || getPlatform() === "n" || isNvue();
    return result;
  }
  function shouldBindUniAppLifecycle() {
    let result = !isH5() && getPlatform() !== "n" && !isNvue();
    result = !isH5() && getPlatform() !== "n" && !isNvue();
    return result;
  }
  const uniAppHookRegistry = {
    showBound: false,
    hideBound: false,
    appShowCb: void 0,
    appHideCb: void 0
  };
  function tryBindUniAppLifecycle(app, opts = {}) {
    if (!shouldBindUniAppLifecycle())
      return false;
    const u = getUni$7();
    if (!u)
      return false;
    if (!uniAppHookRegistry.showBound && typeof u.onAppShow === "function") {
      uniAppHookRegistry.appShowCb = (e) => handleAppShow(app, e !== null && e !== void 0 ? e : {}, opts);
      tryRun(() => u.onAppShow(uniAppHookRegistry.appShowCb), void 0);
      uniAppHookRegistry.showBound = true;
    }
    if (!uniAppHookRegistry.hideBound && typeof u.onAppHide === "function") {
      uniAppHookRegistry.appHideCb = () => handleAppHide(app, opts);
      tryRun(() => u.onAppHide(uniAppHookRegistry.appHideCb), void 0);
      uniAppHookRegistry.hideBound = true;
    }
    return uniAppHookRegistry.showBound && uniAppHookRegistry.hideBound;
  }
  function unbindUniAppLifecycle() {
    if (!uniAppHookRegistry.showBound && !uniAppHookRegistry.hideBound)
      return;
    const cur = getUni$7();
    if (uniAppHookRegistry.showBound && uniAppHookRegistry.appShowCb && (cur === null || cur === void 0 ? void 0 : cur.offAppShow)) {
      tryRun(() => cur.offAppShow(uniAppHookRegistry.appShowCb), void 0);
    }
    if (uniAppHookRegistry.hideBound && uniAppHookRegistry.appHideCb && (cur === null || cur === void 0 ? void 0 : cur.offAppHide)) {
      tryRun(() => cur.offAppHide(uniAppHookRegistry.appHideCb), void 0);
    }
    uniAppHookRegistry.showBound = false;
    uniAppHookRegistry.hideBound = false;
    uniAppHookRegistry.appShowCb = void 0;
    uniAppHookRegistry.appHideCb = void 0;
  }
  function bindLifecycle(app, opts = {}) {
    let bound = true;
    const mixin = {
      onLaunch(options = {}) {
        handleLaunch(app, options, opts);
      },
      onLoad() {
      },
      onShow() {
        const vmType = getPageVmType(this);
        cancelPageAppHideDefer();
        if (state$1.pendingBackgroundResume && shouldEarlyConsumeBackgroundResumeInMixin()) {
          tryConsumeBackgroundResume(app, {}, opts, "mixin.onShow");
        }
        state$1.isHide = false;
        if (vmType === "page") {
          handlePageShow(app, this, opts);
        }
        if (shouldMixinDispatchAppLifecycle() && vmType === "app") {
          handleAppShow(app, {}, opts);
        }
      },
      onHide() {
        state$1.isHide = true;
        if (getPageVmType(this) === "page") {
          handlePageHide(app);
          tryVue3AppHideFromPageOnHide(app, opts);
        }
        if (shouldMixinDispatchAppLifecycle() && getPageVmType(this) === "app" && !state$1.pendingBackgroundResume) {
          handleAppHide(app, opts);
        }
      },
      onUnload() {
        if (state$1.isHide) {
          state$1.isHide = false;
          return;
        }
        handlePageHide(app);
      },
      onError(e) {
        handleError(app, e);
      }
    };
    if (shouldBindUniAppLifecycle()) {
      tryBindUniAppLifecycle(app, opts);
    }
    return {
      mixin,
      tryBindUniAppHooks: () => shouldBindUniAppLifecycle() && tryBindUniAppLifecycle(app, opts),
      unbind() {
        if (!bound)
          return;
        bound = false;
        unbindUniAppLifecycle();
      }
    };
  }
  const STAT_VERSION_PUBLIC = "5.24";
  const STAT_URL = "https://tongji.dcloud.io/uni/stat";
  const STAT_H5_URL = "https://tongji.dcloud.io/uni/stat.gif";
  const REPORT_INTERVAL_SEC = 10;
  const HTTP_MAX_RETRIES = 3;
  const CLOUD_MAX_RETRIES = 2;
  const IMAGE_MAX_RETRIES = 2;
  const RETRY_BASE_DELAY_MS = 1e3;
  const MP_WEIXIN_USE_PRELOAD_ASSETS_REPORT = true;
  const MP_WEIXIN_PRELOAD_TIMEOUT_MS = 3e4;
  const MP_WEIXIN_PRELOAD_FIRST_FLUSH_DELAY_MS = 2e3;
  const APP_CHANNEL_FIRST_FLUSH_DELAY_MS = 300;
  const SINGLE_EVENT_MAX_BYTES = 4 * 1024;
  const BATCH_REQUESTS_MAX_BYTES = 4 * 1024;
  const BATCH_MAX_EVENTS = 30;
  const QUEUE_MAX_EVENTS = 1e3;
  const RETRY_MAX_ATTEMPTS = 5;
  const IMAGE_REPORT_DEFAULTS = {
    host: "https://tongji-collector.dcloud.net.cn",
    /** 正式环境 */
    projectId: "964f0397-af5d-45bf-99d6-8fb3500d7849",
    topicId: "8563e231-f4cd-4ab0-8870-917e4b04e810"
    // 以下为历史测试环境（已停用，勿删便于回切排查）
    // projectId: '9fad19a2-b7f1-47f5-87ff-8621f545ab61',
    // topicId: '99b55c91-ed80-406e-b205-e9d18aca744d',
  };
  function getAppId$1() {
    var _a2;
    return (_a2 = "__UNI__3D45D5E") !== null && _a2 !== void 0 ? _a2 : "";
  }
  function assertCloudResultOk(res) {
    if (!res || typeof res !== "object")
      return;
    const r = res;
    if (r.success === false) {
      throw new Error("cloud receiver reported success=false");
    }
    if (typeof r.errCode === "number" && r.errCode !== 0) {
      throw new Error("cloud receiver reported errCode=" + String(r.errCode));
    }
  }
  function resolveSpace(injected) {
    if (injected)
      return injected;
    const raw = resolveUniRuntime();
    const u = raw != null && typeof raw === "object" ? raw : void 0;
    return u === null || u === void 0 ? void 0 : u.__stat_uniCloud_space;
  }
  function createCloudChannel(opts = {}) {
    var _a2, _b2;
    const receiverName = (_a2 = opts.receiverName) !== null && _a2 !== void 0 ? _a2 : "uni-stat-receiver";
    const maxRetries = (_b2 = opts.maxRetries) !== null && _b2 !== void 0 ? _b2 : CLOUD_MAX_RETRIES;
    function getReceiver() {
      const space = resolveSpace(opts.uniCloudSpace);
      if (!space || typeof space.importObject !== "function")
        return void 0;
      try {
        return space.importObject(receiverName, { customUI: true });
      } catch (e) {
        logger.warn("[uni统计 2.0] cloud importObject threw", e);
        return void 0;
      }
    }
    function once(payload) {
      const receiver = getReceiver();
      if (!receiver || typeof receiver.report !== "function") {
        return Promise.reject(new Error("uniCloud space unavailable"));
      }
      return Promise.resolve(receiver.report(payload)).then((res) => {
        assertCloudResultOk(res);
      });
    }
    return {
      name: "2.0",
      available() {
        const space = resolveSpace(opts.uniCloudSpace);
        return !!(space && typeof space.importObject === "function");
      },
      send(payload) {
        return __awaiter(this, void 0, void 0, function* () {
          try {
            yield withRetry(() => once(payload), {
              times: maxRetries,
              baseDelayMs: RETRY_BASE_DELAY_MS,
              sleep: opts.sleep
            });
          } catch (e) {
            logger.warn("[uni统计 2.0] 统计上报失败（云函数已重试）", e);
            throw e;
          }
        });
      }
    };
  }
  function getActionLabel(lt) {
    switch (lt) {
      case LT.Launch:
        return "应用启动";
      case LT.Hide:
        return "应用进入后台";
      case LT.Page:
        return "页面切换";
      case LT.Event:
        return "事件触发";
      case LT.Error:
        return "应用错误";
      case LT.Push:
        return "PUSH 设备标识";
      default:
        return `未知事件 (lt=${String(lt !== null && lt !== void 0 ? lt : "?")})`;
    }
  }
  function bucketSize(bucket) {
    let n2 = 0;
    for (const lt of Object.keys(bucket)) {
      const arr = bucket[lt];
      if (Array.isArray(arr))
        n2 += arr.length;
    }
    return n2;
  }
  function bucketSummary(bucket) {
    const parts = [];
    for (const lt of Object.keys(bucket)) {
      const arr = bucket[lt];
      if (Array.isArray(arr) && arr.length > 0) {
        parts.push(`lt=${lt}×${arr.length}`);
      }
    }
    return parts.join(", ") || "<空>";
  }
  function logCollect(data) {
    if (!logger.isDebug())
      return;
    const lt = data.lt;
    const label = getActionLabel(lt);
    logger.debug(`=== 统计数据采集：${label} (lt=${String(lt !== null && lt !== void 0 ? lt : "?")}) ===`);
    logger.debug(data);
    logger.debug("=== 采集结束 ===");
  }
  function logBoot(info) {
    if (!logger.isDebug())
      return;
    const timeoutParts = [];
    if (info.backgroundTimeoutSec != null) {
      timeoutParts.push(`后台超时(新会话): ${info.backgroundTimeoutSec}s`);
    }
    if (info.pageInactiveTimeoutSec != null) {
      timeoutParts.push(`前台无操作超时: ${info.pageInactiveTimeoutSec}s`);
    }
    const timeoutSeg = timeoutParts.length > 0 ? ` | ${timeoutParts.join(" | ")}` : "";
    const lines = [
      "=== uni统计 2.0 已启用 ===",
      `上报间隔: ${info.reportIntervalSec}s${timeoutSeg} | 应用APPID: ${info.ak || "<未注入>"}${info.appName ? ` | 应用名: ${info.appName}` : ""}${info.vueMode ? ` | ${info.vueMode}` : ""}`
    ];
    if (info.debugFromManifest) {
      lines.push("调试模式：已从 manifest.uniStatistics.debug 自动开启");
    }
    lines.push("=== 后续将在每次采集 / 上报时输出过程日志 ===");
    logger.debug(lines.join("\n"));
  }
  function logReportStart(info) {
    if (!logger.isDebug())
      return;
    const total = bucketSize(info.bucket);
    const summary = bucketSummary(info.bucket);
    logger.debug(`=== 准备上报：共 ${total} 条事件 (${summary}) ===`);
  }
  function logReportFailureReason(info) {
    if (!logger.isDebug())
      return;
    logger.debug(`原因: ${describeError(info.error)}`);
    if (info.persistedId) {
      logger.debug(`已暂存重试队列 [retryId=${info.persistedId}]，下次启动自动续传`);
    } else {
      logger.debug("未能写入重试队列：本批数据已丢弃");
    }
  }
  function logReportSummary(info) {
    if (!logger.isDebug())
      return;
    if (info.failedCount === 0) {
      logger.debug(`=== 上报成功： ${info.okCount} 条事件已送达, 用时 ${info.elapsedMs}ms ===`);
    } else if (info.okCount === 0) {
      logger.debug(`=== 上报失败： ${info.failedCount} 条事件未送达, 用时 ${info.elapsedMs}ms ===`);
    } else {
      logger.debug(`=== 上报完成：成功 ${info.okCount} 条，失败 ${info.failedCount} 条，用时 ${info.elapsedMs}ms ===`);
    }
  }
  function logNoChannel(info) {
    if (!logger.isDebug())
      return;
    logger.debug(`=== 上报跳过：当前无可用通道，已回滚 ${bucketSize(info.bucket)} 条事件入队 ===`);
  }
  function logRecoverStart(count) {
    if (!logger.isDebug())
      return;
    logger.debug(`=== 冷启续传：发现 ${count} 条历史 payload，开始逐条重发 ===`);
  }
  function logRecoverItem(info) {
    if (!logger.isDebug())
      return;
    if (info.ok) {
      logger.debug(`续传成功 (${info.index}/${info.total})`);
    } else {
      logger.debug(`续传失败 (${info.index}/${info.total})：${describeError(info.error)}`);
    }
  }
  function describeError(e) {
    if (!e)
      return "<无错误对象>";
    if (e instanceof Error) {
      return `${e.name}: ${e.message}`;
    }
    if (typeof e === "string")
      return e;
    return safeStringify(e) || String(e);
  }
  function omitEmptyStringFieldsForUpload(data) {
    const out = {};
    for (const key of Object.keys(data)) {
      const v = data[key];
      if (v === "")
        continue;
      out[key] = v;
    }
    return out;
  }
  const LT_ORDER = {
    "1": 1,
    "11": 2,
    "21": 3,
    "31": 4,
    "101": 5,
    "3": 100
  };
  const UNKNOWN_LT_WEIGHT = 50;
  function handleData(buckets) {
    return JSON.stringify(flatten(buckets));
  }
  function flatten(buckets) {
    const ltKeys = Object.keys(buckets);
    ltKeys.sort((a, b) => weightOf(a) - weightOf(b));
    const out = [];
    for (let i = 0; i < ltKeys.length; i++) {
      const lt = ltKeys[i];
      const list = buckets[lt];
      if (!list || list.length === 0)
        continue;
      for (let j = 0; j < list.length; j++)
        out.push(list[j]);
    }
    return out;
  }
  function weightOf(lt) {
    const w = LT_ORDER[lt];
    return typeof w === "number" ? w : UNKNOWN_LT_WEIGHT;
  }
  function chunkEvents(events, opts = {}) {
    var _a2, _b2;
    const maxEvents2 = (_a2 = opts.maxEvents) !== null && _a2 !== void 0 ? _a2 : Infinity;
    const maxBytes = (_b2 = opts.maxBytes) !== null && _b2 !== void 0 ? _b2 : Infinity;
    const out = [];
    if (!Array.isArray(events) || events.length === 0)
      return out;
    const safeMaxEvents = maxEvents2 > 0 ? maxEvents2 : Infinity;
    const safeMaxBytes = maxBytes > 0 ? maxBytes : Infinity;
    let cur = [];
    let curBytes = 2;
    for (let i = 0; i < events.length; i++) {
      const e = events[i];
      let s2 = "";
      try {
        s2 = JSON.stringify(e);
      } catch (_c) {
        continue;
      }
      const inc = cur.length === 0 ? s2.length : s2.length + 1;
      const wouldExceed = cur.length >= safeMaxEvents || cur.length > 0 && curBytes + inc > safeMaxBytes;
      if (wouldExceed) {
        out.push(cur);
        cur = [];
        curBytes = 2;
      }
      cur.push(e);
      curBytes += cur.length === 1 ? s2.length : s2.length + 1;
    }
    if (cur.length > 0)
      out.push(cur);
    return out;
  }
  function handleDataChunked(buckets, opts = {}) {
    const events = flatten(buckets);
    if (events.length === 0)
      return [];
    const chunks = chunkEvents(events, opts);
    const out = [];
    for (let i = 0; i < chunks.length; i++) {
      out.push(JSON.stringify(chunks[i]));
    }
    return out;
  }
  class PermanentChannelError extends Error {
    constructor(message) {
      super(message);
      this.permanent = true;
      this.name = "PermanentChannelError";
      Object.setPrototypeOf(this, PermanentChannelError.prototype);
    }
  }
  function isPermanentChannelError(err) {
    if (!err || typeof err !== "object")
      return false;
    if (err instanceof PermanentChannelError)
      return true;
    const e = err;
    if (e.name === "PermanentChannelError")
      return true;
    if (e.permanent === true)
      return true;
    return false;
  }
  function defaultGenPayloadId(nowMs2) {
    return "p-" + nowMs2.toString(36) + "-" + Math.random().toString(36).slice(2, 6);
  }
  function createCollector(deps) {
    let firstFlushDone = false;
    let deferredFlushTimer = null;
    function cancelDeferredFlush() {
      if (deferredFlushTimer == null)
        return;
      clearTimeout(deferredFlushTimer);
      deferredFlushTimer = null;
    }
    function triggerAutoFlush() {
      var _a2;
      const deferMs = Math.max(0, Math.floor((_a2 = deps.firstFlushDeferMs) !== null && _a2 !== void 0 ? _a2 : 0));
      if (!firstFlushDone && deferMs > 0) {
        if (deferredFlushTimer != null)
          return;
        deferredFlushTimer = setTimeout(() => {
          deferredFlushTimer = null;
          firstFlushDone = true;
          void flushImpl(false).catch((e) => logger.warn("[uni统计 2.0] auto-flush failed", e));
        }, deferMs);
        return;
      }
      firstFlushDone = true;
      void flushImpl(false).catch((e) => logger.warn("[uni统计 2.0] auto-flush failed", e));
    }
    function report(input) {
      tryRun(() => {
        const t = typeof input.t === "number" ? input.t : deps.nowSec();
        const snap = deps.session.getSnapshot();
        let sessionForCtx;
        if (snap) {
          const seq = deps.session.nextSeq();
          sessionForCtx = Object.assign({}, snap, { seq });
        }
        if (snap && input.lt === LT.Event && deps.session.touch) {
          deps.session.touch(t);
        }
        const ctx = Object.assign({}, input, {
          t,
          session: sessionForCtx
        });
        const data = deps.builder.build(ctx);
        logCollect(data);
        deps.queue.enqueue(omitEmptyStringFieldsForUpload(data));
        if (deps.queue.shouldFlush()) {
          triggerAutoFlush();
        }
      }, void 0);
    }
    function applyUploadFields(bucket) {
      const fields = deps.resolveUploadFields ? deps.resolveUploadFields() : {};
      const keys = Object.keys(fields).filter((key) => {
        const v = fields[key];
        return v !== "" && v !== void 0 && v !== null;
      });
      if (keys.length === 0)
        return;
      for (const lt of Object.keys(bucket)) {
        const list = bucket[lt];
        if (!Array.isArray(list))
          continue;
        for (let i = 0; i < list.length; i++) {
          const item = list[i];
          for (let j = 0; j < keys.length; j++) {
            const key = keys[j];
            item[key] = fields[key];
          }
        }
      }
    }
    function applyUploadFieldsToRequests(requests) {
      const fields = deps.resolveUploadFields ? deps.resolveUploadFields() : {};
      const keys = Object.keys(fields).filter((key) => {
        const v = fields[key];
        return v !== "" && v !== void 0 && v !== null;
      });
      if (keys.length === 0)
        return requests;
      try {
        const events = JSON.parse(requests);
        if (!Array.isArray(events))
          return requests;
        for (let i = 0; i < events.length; i++) {
          const item = events[i];
          if (!item || typeof item !== "object")
            continue;
          for (let j = 0; j < keys.length; j++) {
            const key = keys[j];
            item[key] = fields[key];
          }
        }
        return JSON.stringify(events);
      } catch (_a2) {
        return requests;
      }
    }
    function applyUploadFieldsToPayload(payload) {
      const requests = applyUploadFieldsToRequests(payload.requests);
      if (requests === payload.requests)
        return payload;
      return Object.assign({}, payload, { requests });
    }
    function flushImpl() {
      return __awaiter(this, arguments, void 0, function* (force = false) {
        var _a2, _b2, _c, _d, _e;
        if (!deps.queue.shouldFlush(force))
          return;
        if (deps.isNetworkOffline) {
          let offline = false;
          try {
            offline = yield deps.isNetworkOffline();
          } catch (_f) {
            offline = false;
          }
          if (offline) {
            logger.warn("[uni统计 2.0] 当前无网络，延后 flush");
            return;
          }
        }
        const snapshot = deps.queue.flush();
        if (!snapshot)
          return;
        applyUploadFields(snapshot);
        const channel = deps.selectChannel();
        if (!channel) {
          logger.warn("[uni统计 2.0] 无可用上报线路，本批已回滚队列");
          logNoChannel({ bucket: snapshot });
          deps.queue.rollback(snapshot);
          return;
        }
        const globalMaxBytes = (_b2 = (_a2 = deps.batchLimits) === null || _a2 === void 0 ? void 0 : _a2.maxBytes) !== null && _b2 !== void 0 ? _b2 : BATCH_REQUESTS_MAX_BYTES;
        const channelMaxBytes = typeof channel.maxRequestBytes === "function" ? channel.maxRequestBytes() : Number.POSITIVE_INFINITY;
        const limits = {
          maxEvents: (_d = (_c = deps.batchLimits) === null || _c === void 0 ? void 0 : _c.maxEvents) !== null && _d !== void 0 ? _d : BATCH_MAX_EVENTS,
          maxBytes: Math.min(globalMaxBytes, channelMaxBytes)
        };
        const chunks = handleDataChunked(snapshot, limits);
        if (chunks.length === 0) {
          logger.warn("[uni统计 2.0] flush 切片结果为空，已回滚队列", snapshot);
          deps.queue.rollback(snapshot);
          return;
        }
        const startMs = deps.nowMs();
        let totalCount = 0;
        for (const lt of Object.keys(snapshot)) {
          const arr = snapshot[lt];
          if (Array.isArray(arr))
            totalCount += arr.length;
        }
        logReportStart({ channel: channel.name, bucket: snapshot });
        const hasLaunch = Array.isArray(snapshot["1"]) && snapshot["1"].length > 0;
        let okEvents = 0;
        let failedEvents = 0;
        let allOk = true;
        let firstChunkOk = true;
        for (let i = 0; i < chunks.length; i++) {
          const requests = chunks[i];
          const payload = {
            usv: deps.config.usv,
            t: deps.nowSec(),
            requests,
            _id: ((_e = deps.genPayloadId) !== null && _e !== void 0 ? _e : () => defaultGenPayloadId(deps.nowMs()))()
          };
          const sliceEvents = countEvents(requests);
          try {
            yield channel.send(payload);
            okEvents += sliceEvents;
          } catch (e) {
            allOk = false;
            if (i === 0)
              firstChunkOk = false;
            failedEvents += sliceEvents;
            if (isPermanentChannelError(e)) {
              logger.warn("[uni统计 2.0] 统计上报失败（本批已丢弃，不可重试）", e, "sliceBytes=" + requests.length);
              logReportFailureReason({ error: e, persistedId: void 0 });
              continue;
            }
            logger.warn("[uni统计 2.0] 统计上报失败（已暂存，下次启动自动重试）", e);
            const id = deps.retry.persist(payload);
            if (!id) {
              logger.warn("[uni统计 2.0] 统计暂存重试失败（无 retryId），本批已丢弃");
            }
            logReportFailureReason({ error: e, persistedId: id });
          }
        }
        const visitAccepted = hasLaunch ? firstChunkOk : allOk;
        if (visitAccepted) {
          tryRun(() => deps.visit.commitVisitOnAck(deps.nowSec()), void 0);
        } else {
          tryRun(() => deps.visit.rollbackPendingVisit(), void 0);
        }
        logReportSummary({
          channel: channel.name,
          okCount: okEvents,
          failedCount: failedEvents,
          elapsedMs: deps.nowMs() - startMs
        });
      });
    }
    function countEvents(requests) {
      try {
        const arr = JSON.parse(requests);
        return Array.isArray(arr) ? arr.length : 0;
      } catch (_a2) {
        return 0;
      }
    }
    function recoverRetry() {
      return __awaiter(this, void 0, void 0, function* () {
        if (deps.isNetworkOffline) {
          let offline = false;
          try {
            offline = yield deps.isNetworkOffline();
          } catch (_a2) {
            offline = false;
          }
          if (offline) {
            logger.warn("[uni统计 2.0] 当前无网络，延后续传重试");
            return;
          }
        }
        const items = deps.retry.loadAll();
        if (items.length === 0)
          return;
        const channel = deps.selectChannel();
        if (!channel) {
          logger.warn("[uni统计 2.0] 续传重试跳过：当前无可用上报线路");
          return;
        }
        logRecoverStart(items.length);
        let i = 0;
        for (const payload of items) {
          i++;
          const uploadPayload = applyUploadFieldsToPayload(payload);
          try {
            yield channel.send(uploadPayload);
            if (payload._id)
              deps.retry.ack(payload._id);
            logRecoverItem({
              index: i,
              total: items.length,
              payloadId: payload._id,
              ok: true
            });
          } catch (e) {
            if (isPermanentChannelError(e)) {
              if (payload._id)
                deps.retry.ack(payload._id);
              logger.warn("[uni统计 2.0] 续传重试失败（不可重试，已从队列移除）", e, "id=" + payload._id);
              logRecoverItem({
                index: i,
                total: items.length,
                payloadId: payload._id,
                ok: false,
                error: e
              });
              continue;
            }
            if (payload._id && deps.retry.markAttempt) {
              deps.retry.markAttempt(payload._id);
            }
            logger.warn("[uni统计 2.0] 续传重试失败（保留队列，下次启动再试）", e);
            logRecoverItem({
              index: i,
              total: items.length,
              payloadId: payload._id,
              ok: false,
              error: e
            });
          }
        }
      });
    }
    function flush2() {
      return __awaiter(this, arguments, void 0, function* (force = false) {
        cancelDeferredFlush();
        firstFlushDone = true;
        return flushImpl(force);
      });
    }
    function destroy() {
      cancelDeferredFlush();
      firstFlushDone = true;
    }
    return { report, flush: flush2, recoverRetry, destroy };
  }
  function getUni$6() {
    const u = resolveUniRuntime();
    return u != null && typeof u === "object" ? u : void 0;
  }
  function toQuery(payload) {
    const out = [];
    out.push("usv=" + encodeURIComponent(String(payload.usv)));
    out.push("t=" + encodeURIComponent(String(payload.t)));
    out.push("requests=" + encodeURIComponent(payload.requests));
    return out.join("&");
  }
  function tryImageRequest(payload, h5Url = STAT_H5_URL) {
    const ImageCtor = getGlobalObject().Image;
    if (typeof ImageCtor !== "function")
      return false;
    return tryRun(() => {
      const img = new ImageCtor();
      img.src = h5Url + "?" + toQuery(payload);
      return true;
    }, false);
  }
  function createHttpChannel(opts = {}) {
    var _a2, _b2, _c, _d, _e;
    const url = (_a2 = opts.url) !== null && _a2 !== void 0 ? _a2 : STAT_URL;
    const h5Url = (_b2 = opts.h5Url) !== null && _b2 !== void 0 ? _b2 : STAT_H5_URL;
    const ut = (_c = opts.ut) !== null && _c !== void 0 ? _c : "";
    const timeoutMs = (_d = opts.timeoutMs) !== null && _d !== void 0 ? _d : 1e4;
    const maxRetries = (_e = opts.maxRetries) !== null && _e !== void 0 ? _e : HTTP_MAX_RETRIES;
    function once(payload) {
      if (ut === "h5" && opts.preferImageOnH5 !== false) {
        if (tryImageRequest(payload, h5Url))
          return Promise.resolve();
      }
      const u = getUni$6();
      if (!u || typeof u.request !== "function") {
        return Promise.reject(new Error("uni.request unavailable"));
      }
      return new Promise((resolve, reject) => {
        let settled = false;
        const timer = setTimeout(() => {
          if (settled)
            return;
          settled = true;
          reject(new Error("http timeout"));
        }, timeoutMs);
        u.request({
          url,
          method: "POST",
          data: payload,
          timeout: timeoutMs,
          success: (res) => {
            var _a22;
            if (settled)
              return;
            settled = true;
            clearTimeout(timer);
            const code = (_a22 = res === null || res === void 0 ? void 0 : res.statusCode) !== null && _a22 !== void 0 ? _a22 : 0;
            if (code >= 200 && code < 300)
              resolve();
            else
              reject(new Error("http status " + code));
          },
          fail: (e) => {
            if (settled)
              return;
            settled = true;
            clearTimeout(timer);
            reject(e instanceof Error ? e : new Error(String(e)));
          }
        });
      });
    }
    return {
      name: "1.0",
      available() {
        const u = getUni$6();
        return !!(u && typeof u.request === "function");
      },
      send(payload) {
        return __awaiter(this, void 0, void 0, function* () {
          try {
            yield withRetry(() => once(payload), {
              times: maxRetries,
              baseDelayMs: RETRY_BASE_DELAY_MS,
              sleep: opts.sleep
            });
          } catch (e) {
            logger.warn("[uni统计 2.0] 统计上报失败（HTTP 已重试）", e);
            throw e;
          }
        });
      }
    };
  }
  const WEBTRACK_API_PATH = "/WebTrack";
  const WEBTRACK_BEACON_PATH = "/WebTrack.gif";
  function getUni$5() {
    const u = resolveUniRuntime();
    return u != null && typeof u === "object" ? u : void 0;
  }
  const REPORT_URL_BASE_OVERHEAD = 256;
  const REPORT_ENCODE_RATIO = 3;
  function buildStatReportUrl(payload, opts) {
    var _a2;
    const t = ((_a2 = opts.nowMs) !== null && _a2 !== void 0 ? _a2 : () => Date.now())();
    const logs = encodeURIComponent(payload.requests);
    const host = opts.host.replace(/\/+$/, "");
    return host + opts.path + "?ProjectId=" + encodeURIComponent(opts.projectId) + "&TopicId=" + encodeURIComponent(opts.topicId) + "&Logs=" + logs + "&Source=webImg&Time=" + t;
  }
  function summarizeHttpErrorBody(data, maxLen = 320) {
    if (data == null)
      return "";
    if (typeof data === "string") {
      return data.length <= maxLen ? data : data.slice(0, maxLen) + "…";
    }
    try {
      const s2 = JSON.stringify(data);
      return s2.length <= maxLen ? s2 : s2.slice(0, maxLen) + "…";
    } catch (_a2) {
      return String(data).slice(0, maxLen);
    }
  }
  function imageBeaconAwait(url, ms) {
    const ImageCtor = getGlobalObject().Image;
    if (typeof ImageCtor !== "function") {
      return Promise.reject(new PermanentChannelError("当前环境无法完成统计上报"));
    }
    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (settled)
          return;
        settled = true;
        reject(new Error("统计上报超时"));
      }, ms);
      const img = new ImageCtor();
      img.onload = () => {
        if (settled)
          return;
        settled = true;
        clearTimeout(timer);
        resolve();
      };
      img.onerror = () => {
        if (settled)
          return;
        settled = true;
        clearTimeout(timer);
        resolve();
      };
      img.src = url;
    });
  }
  function fetchBeaconAwait(url, ms) {
    const g = getGlobalObject();
    const fetchFn = g.fetch;
    if (typeof fetchFn !== "function") {
      return Promise.reject(new Error("fetch unavailable"));
    }
    const controller = typeof g.AbortController === "function" ? new g.AbortController() : void 0;
    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (settled)
          return;
        settled = true;
        if (controller)
          tryRun(() => controller.abort(), void 0);
        reject(new Error("统计上报超时"));
      }, ms);
      fetchFn(url, {
        method: "GET",
        keepalive: true,
        credentials: "omit",
        signal: controller ? controller.signal : void 0
      }).then((res) => {
        if (settled)
          return;
        settled = true;
        clearTimeout(timer);
        if (res && res.ok) {
          resolve();
          return;
        }
        reject(new Error("统计上报 HTTP " + (res ? res.status : 0)));
      }, (e) => {
        if (settled)
          return;
        settled = true;
        clearTimeout(timer);
        reject(e instanceof Error ? e : new Error(String(e)));
      });
    });
  }
  function getWxPreloadAssets() {
    const wx = getGlobalObject().wx;
    return typeof (wx === null || wx === void 0 ? void 0 : wx.preloadAssets) === "function" ? wx.preloadAssets : void 0;
  }
  function formatWxPreloadFail(err) {
    if (err instanceof Error)
      return err;
    if (err != null && typeof err === "object" && "errMsg" in err) {
      const msg = err.errMsg;
      if (typeof msg === "string" && msg.length > 0)
        return new Error(msg);
    }
    if (err == null)
      return new Error("preloadAssets fail (empty err)");
    return new Error(String(err));
  }
  function mpWeixinPreloadAssetsBeaconAwait(url, ms, preload) {
    return new Promise((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (settled)
          return;
        settled = true;
        reject(new Error("统计上报超时(preloadAssets)"));
      }, ms);
      try {
        preload({
          data: [{ type: "image", src: url }],
          success: () => {
            if (settled)
              return;
            settled = true;
            clearTimeout(timer);
            resolve();
          },
          fail: (err) => {
            if (settled)
              return;
            settled = true;
            clearTimeout(timer);
            reject(formatWxPreloadFail(err));
          }
        });
      } catch (e) {
        if (settled)
          return;
        settled = true;
        clearTimeout(timer);
        reject(e instanceof Error ? e : new Error(String(e)));
      }
    });
  }
  function isMpWeixinPreloadEnabled(opts) {
    var _a2, _b2;
    const enabled = (_a2 = opts.mpWeixinPreloadReport) !== null && _a2 !== void 0 ? _a2 : MP_WEIXIN_USE_PRELOAD_ASSETS_REPORT;
    if (!enabled)
      return false;
    const raw = (_b2 = opts.rawPlatform) !== null && _b2 !== void 0 ? _b2 : getRawPlatform();
    return raw === "mp-weixin";
  }
  function createImageChannel(opts = {}) {
    var _a2, _b2, _c, _d, _e, _f, _g;
    const host = (_a2 = opts.host) !== null && _a2 !== void 0 ? _a2 : IMAGE_REPORT_DEFAULTS.host;
    const projectId = (_b2 = opts.projectId) !== null && _b2 !== void 0 ? _b2 : IMAGE_REPORT_DEFAULTS.projectId;
    const topicId = (_c = opts.topicId) !== null && _c !== void 0 ? _c : IMAGE_REPORT_DEFAULTS.topicId;
    const timeoutMs = (_d = opts.timeoutMs) !== null && _d !== void 0 ? _d : 1e4;
    const maxRetries = (_e = opts.maxRetries) !== null && _e !== void 0 ? _e : IMAGE_MAX_RETRIES;
    const maxUrlLength = (_f = opts.maxUrlLength) !== null && _f !== void 0 ? _f : 6 * 1024;
    const preferBeacon = opts.preferImageBeacon !== false;
    const nowMs2 = opts.nowMs;
    const ut = (_g = opts.ut) !== null && _g !== void 0 ? _g : "";
    const isH52 = ut === "h5";
    const mpWeixinPreload = isMpWeixinPreloadEnabled(opts);
    function configured() {
      return !!(host && projectId && topicId);
    }
    const reportOpts = { host, projectId, topicId, nowMs: nowMs2 };
    function preflightUrl(payload, path) {
      if (!configured()) {
        throw new PermanentChannelError("统计上报未配置：请设置 TLS host、projectId、topicId");
      }
      const url = buildStatReportUrl(payload, {
        host: reportOpts.host,
        projectId: reportOpts.projectId,
        topicId: reportOpts.topicId,
        nowMs: reportOpts.nowMs,
        path
      });
      if (url.length > maxUrlLength) {
        throw new PermanentChannelError("统计上报 URL 过长: " + url.length + " > " + maxUrlLength);
      }
      return url;
    }
    function webTrackGetViaRequest(url) {
      const u = getUni$5();
      if (!u || typeof u.request !== "function") {
        return Promise.reject(new PermanentChannelError("当前环境无法完成统计上报"));
      }
      return new Promise((resolve, reject) => {
        let settled = false;
        const timer = setTimeout(() => {
          if (settled)
            return;
          settled = true;
          reject(new Error("统计上报超时"));
        }, timeoutMs);
        u.request({
          url,
          method: "GET",
          timeout: timeoutMs,
          success: (res) => {
            var _a22;
            if (settled)
              return;
            settled = true;
            clearTimeout(timer);
            const code = (_a22 = res === null || res === void 0 ? void 0 : res.statusCode) !== null && _a22 !== void 0 ? _a22 : 0;
            if (code >= 200 && code < 300) {
              resolve();
              return;
            }
            const hint = summarizeHttpErrorBody(res === null || res === void 0 ? void 0 : res.data);
            reject(new Error(hint ? `统计上报 HTTP ${code}: ${hint}` : `统计上报 HTTP ${code}`));
          },
          fail: (e) => {
            if (settled)
              return;
            settled = true;
            clearTimeout(timer);
            reject(e instanceof Error ? e : new Error(String(e)));
          }
        });
      });
    }
    function onceH5(payload) {
      const g = getGlobalObject();
      const u = getUni$5();
      const hasRequest = !!(u && typeof u.request === "function");
      if (preferBeacon && typeof g.fetch === "function") {
        return fetchBeaconAwait(preflightUrl(payload, WEBTRACK_BEACON_PATH), timeoutMs);
      }
      if (hasRequest) {
        return webTrackGetViaRequest(preflightUrl(payload, WEBTRACK_API_PATH));
      }
      if (preferBeacon && typeof g.Image === "function") {
        return imageBeaconAwait(preflightUrl(payload, WEBTRACK_BEACON_PATH), timeoutMs);
      }
      return Promise.reject(new PermanentChannelError("当前环境无法完成统计上报"));
    }
    function onceMpWeixin(payload) {
      const preloadFn = getWxPreloadAssets();
      if (preloadFn) {
        return mpWeixinPreloadAssetsBeaconAwait(preflightUrl(payload, WEBTRACK_BEACON_PATH), MP_WEIXIN_PRELOAD_TIMEOUT_MS, preloadFn);
      }
      logger.warn("[uni统计 2.0] wx.preloadAssets 不可用，回退 uni.request GET /WebTrack");
      return webTrackGetViaRequest(preflightUrl(payload, WEBTRACK_API_PATH));
    }
    function dispatchReport(payload) {
      if (isH52)
        return onceH5(payload);
      if (mpWeixinPreload)
        return onceMpWeixin(payload);
      return webTrackGetViaRequest(preflightUrl(payload, WEBTRACK_API_PATH));
    }
    return {
      name: "image",
      available() {
        return configured();
      },
      maxRequestBytes() {
        const raw = (maxUrlLength - REPORT_URL_BASE_OVERHEAD) / REPORT_ENCODE_RATIO;
        return Math.max(512, Math.floor(raw));
      },
      send(payload) {
        return __awaiter(this, void 0, void 0, function* () {
          try {
            yield withRetry(() => dispatchReport(payload), {
              times: maxRetries,
              baseDelayMs: RETRY_BASE_DELAY_MS,
              sleep: opts.sleep
            });
          } catch (e) {
            if (isPermanentChannelError(e)) {
              logger.warn("[uni统计 2.0] 统计上报失败（不可重试）", e);
            } else {
              logger.warn("[uni统计 2.0] 统计上报失败（已重试）", e);
            }
            throw e;
          }
        });
      }
    };
  }
  function s(v, def = "") {
    if (typeof v === "string")
      return v;
    if (typeof v === "number" && Number.isFinite(v))
      return String(v);
    return def;
  }
  function n(v, def = 0) {
    if (typeof v === "number" && Number.isFinite(v))
      return v;
    if (typeof v === "string" && v.length > 0) {
      const x = Number(v);
      if (Number.isFinite(x))
        return x;
    }
    return def;
  }
  function createStatDataBuilder(deps) {
    function baseFields() {
      var _a2, _b2, _c;
      const { config: config2, platform, system, locale, device, net, location: location2, pkg, legacy, web } = deps;
      return {
        ak: s(config2.ak),
        usv: s(config2.usv),
        v: s((_a2 = config2.v) !== null && _a2 !== void 0 ? _a2 : system.appVersion),
        ch: s(config2.ch),
        ut: s(platform.ut),
        p: s((_b2 = platform.p) !== null && _b2 !== void 0 ? _b2 : system.osP),
        on: s(system.on),
        did: s(device.uuid),
        brand: s(system.brand),
        md: s(system.md),
        sv: s(system.sv),
        mpsdk: s(system.sdkVersion),
        mpv: s(system.mpvHostVersion),
        pr: n(locale.pr, 1),
        ww: n(locale.ww),
        wh: n(locale.wh),
        sw: n(locale.sw),
        sh: n(locale.sh),
        lang: s(locale.lang),
        net: s(net.net, "unknown"),
        lat: s(location2.lat),
        lng: s(location2.lng),
        mpn: s((_c = legacy === null || legacy === void 0 ? void 0 : legacy.mpn) !== null && _c !== void 0 ? _c : pkg.mpn),
        tdaid: s(pkg.tdaid),
        pkn: s(pkg.pkn),
        an: s(pkg.an),
        domain: s(web.domain)
      };
    }
    function sessionFields(ctx) {
      if (!ctx.session)
        return {};
      return {
        sid: ctx.session.sid,
        cst: ctx.session.sct
      };
    }
    function pageFields(ctx) {
      const out = {};
      if (ctx.url !== void 0)
        out.url = s(ctx.url);
      if (ctx.urlref !== void 0)
        out.urlref = s(ctx.urlref);
      if (ctx.urlref_ts !== void 0)
        out.urlref_ts = n(ctx.urlref_ts);
      if (ctx.ttn !== void 0)
        out.ttn = s(ctx.ttn);
      if (ctx.ttpj !== void 0)
        out.ttpj = s(ctx.ttpj);
      if (ctx.ttc !== void 0)
        out.ttc = s(ctx.ttc);
      return out;
    }
    function entryFields(ctx) {
      if (ctx.lt === "11") {
        return {
          iey: toIey(ctx.iey !== void 0 ? ctx.iey : false),
          ppiey: toIey(ctx.ppiey !== void 0 ? ctx.ppiey : false)
        };
      }
      return {};
    }
    function visitFields(ctx) {
      if (ctx.lt !== "1")
        return {};
      if (!ctx.visit)
        return {};
      return {
        fvts: ctx.visit.fvts,
        lvts: ctx.visit.lvts,
        tvc: ctx.visit.tvc
      };
    }
    function launchFields(ctx) {
      if (ctx.lt !== "1")
        return {};
      if (ctx.sc === void 0)
        return {};
      return { sc: s(ctx.sc) };
    }
    function errorFields(ctx) {
      if (ctx.lt !== "31" || !ctx.errMsg)
        return {};
      const ERR_MSG_MAX = 3 * 1024;
      const TRUNC_SUFFIX = "…[truncated]";
      let em = s(ctx.errMsg);
      if (em.length > ERR_MSG_MAX) {
        em = em.slice(0, ERR_MSG_MAX - TRUNC_SUFFIX.length) + TRUNC_SUFFIX;
      }
      return { em };
    }
    function pushFields(ctx) {
      if (ctx.lt !== "101" || !ctx.cid)
        return {};
      return { cid: s(ctx.cid) };
    }
    function build(ctx) {
      const safeCustom = {};
      if (ctx.custom) {
        const reserved = /* @__PURE__ */ new Set([
          "lt",
          "t",
          "sid",
          "cst",
          "did",
          "p",
          "on",
          "mpv",
          "domain",
          "fvts",
          "lvts",
          "tvc",
          "sc"
        ]);
        for (const k of Object.keys(ctx.custom)) {
          if (!reserved.has(k))
            safeCustom[k] = ctx.custom[k];
        }
      }
      const out = { lt: ctx.lt, t: n(ctx.t) };
      Object.assign(out, baseFields(), sessionFields(ctx), pageFields(ctx), entryFields(ctx), visitFields(ctx), launchFields(ctx), errorFields(ctx), pushFields(ctx), safeCustom);
      return out;
    }
    return { build };
  }
  function normalizeChannelValue(value) {
    if (typeof value === "string")
      return value;
    if (typeof value === "number" && Number.isFinite(value))
      return String(value);
    return "";
  }
  function getAppChannel() {
    const plus2 = getGlobalObject().plus;
    if (!isApp() && !(plus2 === null || plus2 === void 0 ? void 0 : plus2.runtime))
      return "";
    const raw = tryRun(() => {
      var _a2;
      return (_a2 = plus2 === null || plus2 === void 0 ? void 0 : plus2.runtime) === null || _a2 === void 0 ? void 0 : _a2.channel;
    }, void 0);
    return normalizeChannelValue(raw);
  }
  let cachedStatic = null;
  function getUni$4() {
    const u = resolveUniRuntime();
    return u != null && typeof u === "object" ? u : void 0;
  }
  function mergeWxHostSnapshots() {
    const raw = getRawPlatform();
    if (raw !== "mp-weixin" && raw !== "mp-qq")
      return null;
    const wxHost = getGlobalObject().wx;
    if (!wxHost)
      return null;
    const sync = typeof wxHost.getSystemInfoSync === "function" ? tryRun(() => wxHost.getSystemInfoSync(), null) : null;
    const device = typeof wxHost.getDeviceInfo === "function" ? tryRun(() => wxHost.getDeviceInfo(), null) : null;
    const appBase = typeof wxHost.getAppBaseInfo === "function" ? tryRun(() => wxHost.getAppBaseInfo(), null) : null;
    const windowInfo = typeof wxHost.getWindowInfo === "function" ? tryRun(() => wxHost.getWindowInfo(), null) : null;
    return mergeSystemSnapshots(sync, device, appBase, windowInfo);
  }
  function mergeSystemSnapshots(...parts) {
    const out = {};
    for (const p of parts) {
      if (!p)
        continue;
      for (const k of Object.keys(p)) {
        const v = p[k];
        if (v !== void 0 && v !== null)
          out[k] = v;
      }
    }
    return out;
  }
  function mergedSystemInfo() {
    const u = getUni$4();
    const sync = u && typeof u.getSystemInfoSync === "function" ? tryRun(() => u.getSystemInfoSync(), null) : null;
    const device = u && typeof u.getDeviceInfo === "function" ? tryRun(() => u.getDeviceInfo(), null) : null;
    const appBase = u && typeof u.getAppBaseInfo === "function" ? tryRun(() => u.getAppBaseInfo(), null) : null;
    const windowInfo = u && typeof u.getWindowInfo === "function" ? tryRun(() => u.getWindowInfo(), null) : null;
    const fromUni = mergeSystemSnapshots(sync, device, appBase, windowInfo);
    const fromWx = mergeWxHostSnapshots();
    const merged = fromWx ? mergeSystemSnapshots(fromUni, fromWx) : fromUni;
    return merged;
  }
  function resolveUniConfigAppVersion() {
    return tryRun(() => {
      const cfg = getGlobalObject().__uniConfig;
      return typeof (cfg === null || cfg === void 0 ? void 0 : cfg.appVersion) === "string" ? cfg.appVersion : "";
    }, "");
  }
  function resolveBuildTimeAppVersion() {
    const raw = "1.0.0";
    return typeof raw === "string" ? raw : "";
  }
  function resolveAppVersionForStat(plus2, sys) {
    var _a2;
    const fromPlus = (_a2 = plus2 === null || plus2 === void 0 ? void 0 : plus2.runtime) === null || _a2 === void 0 ? void 0 : _a2.version;
    if (typeof fromPlus === "string" && fromPlus)
      return fromPlus;
    const fromSys = sys.appVersion;
    if (typeof fromSys === "string" && fromSys)
      return fromSys;
    const fromUniConfig = resolveUniConfigAppVersion();
    if (fromUniConfig)
      return fromUniConfig;
    return resolveBuildTimeAppVersion();
  }
  function buildOnForStat(sys) {
    const rom = typeof sys.romName === "string" ? sys.romName.trim() : "";
    if (rom) {
      const romVer = typeof sys.romVersion === "string" ? sys.romVersion.trim() : "";
      return romVer ? `${rom} ${romVer}`.trim() : rom;
    }
    return typeof sys.osName === "string" ? sys.osName.trim() : "";
  }
  function getSystemInfo() {
    var _a2, _b2, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p, _q, _r, _s, _t;
    if (cachedStatic)
      return cachedStatic;
    const sys = mergedSystemInfo();
    const plus2 = getGlobalObject().plus;
    const appVersion = resolveAppVersionForStat(plus2, sys);
    cachedStatic = {
      brand: (_b2 = (_a2 = sys.deviceBrand) !== null && _a2 !== void 0 ? _a2 : sys.brand) !== null && _b2 !== void 0 ? _b2 : "",
      md: (_d = (_c = sys.deviceModel) !== null && _c !== void 0 ? _c : sys.model) !== null && _d !== void 0 ? _d : "",
      sv: (_f = (_e = sys.osVersion) !== null && _e !== void 0 ? _e : sys.system) !== null && _f !== void 0 ? _f : "",
      v: (_h = (_g = sys.hostVersion) !== null && _g !== void 0 ? _g : sys.version) !== null && _h !== void 0 ? _h : "",
      ut: (_j = sys.deviceType) !== null && _j !== void 0 ? _j : "unknown",
      appVersion,
      appWgtVersion: (_p = (_o = (_l = (_k = plus2 === null || plus2 === void 0 ? void 0 : plus2.runtime) === null || _k === void 0 ? void 0 : _k.appWgtVersion) !== null && _l !== void 0 ? _l : (_m = plus2 === null || plus2 === void 0 ? void 0 : plus2.runtime) === null || _m === void 0 ? void 0 : _m.appWgtRevision) !== null && _o !== void 0 ? _o : sys.appWgtVersion) !== null && _p !== void 0 ? _p : "",
      mpvHostVersion: ((_r = (_q = sys.hostVersion) !== null && _q !== void 0 ? _q : sys.version) !== null && _r !== void 0 ? _r : "").trim(),
      on: buildOnForStat(sys),
      sdkVersion: (_t = (_s = sys.hostSDKVersion) !== null && _s !== void 0 ? _s : sys.SDKVersion) !== null && _t !== void 0 ? _t : "",
      statusBarHeight: typeof sys.statusBarHeight === "number" ? sys.statusBarHeight : 0,
      osP: normalizeStatOsP({
        platform: sys.platform,
        osName: sys.osName,
        system: sys.system
      })
    };
    return cachedStatic;
  }
  function getLocaleAndScreen() {
    var _a2, _b2;
    const sys = mergedSystemInfo();
    const prRaw = typeof sys.pixelRatio === "number" ? sys.pixelRatio : typeof sys.devicePixelRatio === "number" ? sys.devicePixelRatio : 1;
    return {
      lang: ((_b2 = (_a2 = sys.hostLanguage) !== null && _a2 !== void 0 ? _a2 : sys.language) !== null && _b2 !== void 0 ? _b2 : "").replace(/_/g, "-"),
      ww: typeof sys.windowWidth === "number" ? sys.windowWidth : 0,
      wh: typeof sys.windowHeight === "number" ? sys.windowHeight : 0,
      sw: typeof sys.screenWidth === "number" ? sys.screenWidth : 0,
      sh: typeof sys.screenHeight === "number" ? sys.screenHeight : 0,
      pr: prRaw > 0 ? prRaw : 1
    };
  }
  let cached$1 = null;
  function getUni$3() {
    const u = resolveUniRuntime();
    return u != null && typeof u === "object" ? u : void 0;
  }
  function getPlus() {
    return getGlobalObject().plus;
  }
  function getMpTdaid(platform) {
    const u = getUni$3();
    switch (platform) {
      case "wx":
      case "qq": {
        if (typeof (u === null || u === void 0 ? void 0 : u.getAccountInfoSync) === "function") {
          const id = tryRun(() => {
            var _a2, _b2;
            return (_b2 = (_a2 = u.getAccountInfoSync().miniProgram) === null || _a2 === void 0 ? void 0 : _a2.appId) !== null && _b2 !== void 0 ? _b2 : "";
          }, "");
          if (id)
            return id;
        }
        const wxHost = getGlobalObject().wx;
        if (typeof (wxHost === null || wxHost === void 0 ? void 0 : wxHost.getAccountInfoSync) === "function") {
          const id2 = tryRun(() => {
            var _a2, _b2;
            return (_b2 = (_a2 = wxHost.getAccountInfoSync().miniProgram) === null || _a2 === void 0 ? void 0 : _a2.appId) !== null && _b2 !== void 0 ? _b2 : "";
          }, "");
          if (id2)
            return id2;
        }
        const envId = "__UNI__3D45D5E";
        return typeof envId === "string" ? envId : "";
      }
      case "ali":
      case "dt": {
        const my = getGlobalObject().my;
        if (!my)
          return "";
        const v1 = tryRun(() => {
          var _a2, _b2;
          return (_b2 = (_a2 = my.getAppIdSync) === null || _a2 === void 0 ? void 0 : _a2.call(my)) !== null && _b2 !== void 0 ? _b2 : "";
        }, "");
        if (v1)
          return v1;
        return tryRun(() => {
          var _a2, _b2, _c;
          return (_c = (_b2 = (_a2 = my.getAccountInfoSync) === null || _a2 === void 0 ? void 0 : _a2.call(my).miniProgram) === null || _b2 === void 0 ? void 0 : _b2.appId) !== null && _c !== void 0 ? _c : "";
        }, "");
      }
      case "tt":
      case "lark": {
        const tt = getGlobalObject().tt;
        return tryRun(() => {
          var _a2, _b2, _c;
          return (_c = (_b2 = (_a2 = tt === null || tt === void 0 ? void 0 : tt.getEnvInfoSync) === null || _a2 === void 0 ? void 0 : _a2.call(tt).microapp) === null || _b2 === void 0 ? void 0 : _b2.appId) !== null && _c !== void 0 ? _c : "";
        }, "");
      }
      case "bd": {
        const swan = getGlobalObject().swan;
        return tryRun(() => {
          var _a2, _b2, _c;
          return (_c = (_b2 = (_a2 = swan === null || swan === void 0 ? void 0 : swan.getEnvInfoSync) === null || _a2 === void 0 ? void 0 : _a2.call(swan).common) === null || _b2 === void 0 ? void 0 : _b2.appKey) !== null && _c !== void 0 ? _c : "";
        }, "");
      }
      default:
        return "";
    }
  }
  function getAppPkn() {
    var _a2, _b2, _c;
    const plus2 = getPlus();
    if (!plus2)
      return "";
    const osName = (_c = (_b2 = (_a2 = plus2.os) === null || _a2 === void 0 ? void 0 : _a2.name) === null || _b2 === void 0 ? void 0 : _b2.toLowerCase()) !== null && _c !== void 0 ? _c : "";
    if (osName.includes("android")) {
      return tryRun(() => {
        var _a22, _b22, _c2, _d, _e;
        return (_e = (_d = (_c2 = (_b22 = (_a22 = plus2.android) === null || _a22 === void 0 ? void 0 : _a22.runtimeMainActivity) === null || _b22 === void 0 ? void 0 : _b22.call(_a22)) === null || _c2 === void 0 ? void 0 : _c2.getPackageName) === null || _d === void 0 ? void 0 : _d.call(_c2)) !== null && _e !== void 0 ? _e : "";
      }, "");
    }
    if (osName === "ios" || osName === "iphone os") {
      const v = tryRun(() => {
        var _a22, _b22;
        return (_b22 = (_a22 = plus2.ios) === null || _a22 === void 0 ? void 0 : _a22.bundleId) !== null && _b22 !== void 0 ? _b22 : "";
      }, "");
      return v || tryRun(() => {
        var _a22, _b22;
        return (_b22 = (_a22 = plus2.runtime) === null || _a22 === void 0 ? void 0 : _a22.appid) !== null && _b22 !== void 0 ? _b22 : "";
      }, "");
    }
    return tryRun(() => {
      var _a22, _b22;
      return (_b22 = (_a22 = plus2.runtime) === null || _a22 === void 0 ? void 0 : _a22.appid) !== null && _b22 !== void 0 ? _b22 : "";
    }, "");
  }
  function getAppName() {
    const plus2 = getPlus();
    if (!plus2)
      return "";
    return tryRun(() => {
      var _a2, _b2;
      return (_b2 = (_a2 = plus2.runtime) === null || _a2 === void 0 ? void 0 : _a2.appname) !== null && _b2 !== void 0 ? _b2 : "";
    }, "") || tryRun(() => {
      var _a2, _b2;
      return (_b2 = (_a2 = plus2.runtime) === null || _a2 === void 0 ? void 0 : _a2.name) !== null && _b2 !== void 0 ? _b2 : "";
    }, "");
  }
  function getEnvAppName() {
    var _a2;
    return (_a2 = "Shopper电商") !== null && _a2 !== void 0 ? _a2 : "";
  }
  function getH5AppName() {
    const env = getEnvAppName();
    if (env)
      return env;
    return tryRun(() => {
      var _a2, _b2;
      return (_b2 = (_a2 = getGlobalObject().document) === null || _a2 === void 0 ? void 0 : _a2.title) !== null && _b2 !== void 0 ? _b2 : "";
    }, "");
  }
  function getPackageInfo() {
    if (cached$1)
      return cached$1;
    const platform = getPlatform();
    let mpn = "";
    let tdaid = "";
    let pkn = "";
    let an = "";
    if (isApp()) {
      tdaid = tryRun(() => {
        var _a2, _b2, _c;
        return (_c = (_b2 = (_a2 = getPlus()) === null || _a2 === void 0 ? void 0 : _a2.runtime) === null || _b2 === void 0 ? void 0 : _b2.appid) !== null && _c !== void 0 ? _c : "";
      }, "");
      pkn = getAppPkn() || tdaid;
      an = getAppName() || getEnvAppName();
      mpn = pkn || tdaid;
    } else if (isMp()) {
      tdaid = getMpTdaid(platform);
      pkn = "";
      an = getEnvAppName();
      mpn = tdaid || "__UNI__3D45D5E";
    } else if (isH5()) {
      tdaid = "";
      pkn = "";
      an = getH5AppName();
      mpn = "";
    } else {
      tdaid = "";
      pkn = "";
      an = getEnvAppName();
      mpn = "";
    }
    cached$1 = { mpn, tdaid, pkn, an };
    return cached$1;
  }
  const EMPTY_WEB_INFO = { domain: "" };
  let cached = null;
  function readWebDomainFromLocation(loc) {
    const protocol = typeof loc.protocol === "string" ? loc.protocol.toLowerCase() : "";
    if (protocol !== "http:" && protocol !== "https:")
      return "";
    if (typeof loc.origin === "string" && loc.origin.trim()) {
      return loc.origin.trim();
    }
    const host = typeof loc.host === "string" && loc.host.trim() ? loc.host.trim() : typeof loc.hostname === "string" ? loc.hostname.trim() : "";
    if (!host)
      return "";
    return `${protocol}//${host}`;
  }
  function getWebInfo() {
    if (!isH5())
      return EMPTY_WEB_INFO;
    if (cached !== null)
      return cached;
    cached = tryRun(() => {
      const win = getGlobalObject();
      const loc = win.location;
      if (!loc)
        return EMPTY_WEB_INFO;
      return { domain: readWebDomainFromLocation(loc) };
    }, EMPTY_WEB_INFO);
    return cached;
  }
  const registry = /* @__PURE__ */ new Map();
  const installedFanout = /* @__PURE__ */ new Map();
  function add(api, handlers) {
    var _a2;
    const set2 = (_a2 = registry.get(api)) !== null && _a2 !== void 0 ? _a2 : /* @__PURE__ */ new Set();
    set2.add(handlers);
    registry.set(api, set2);
    reinstall(api);
    return () => {
      const cur = registry.get(api);
      if (!cur)
        return;
      cur.delete(handlers);
      if (cur.size === 0) {
        registry.delete(api);
        const prev = installedFanout.get(api);
        installedFanout.delete(api);
        if (prev) {
          try {
            getUni$2().removeInterceptor(api, prev);
          } catch (_a22) {
          }
        }
      } else {
        reinstall(api);
      }
    };
  }
  function buildFanout(set2) {
    return {
      invoke(args) {
        let blocked = false;
        for (const h of set2) {
          if (!h.invoke)
            continue;
          const r = h.invoke(args);
          if (r === false)
            blocked = true;
        }
        return blocked ? false : void 0;
      },
      success(res) {
        var _a2;
        for (const h of set2)
          (_a2 = h.success) === null || _a2 === void 0 ? void 0 : _a2.call(h, res);
      },
      fail(err) {
        var _a2;
        for (const h of set2)
          (_a2 = h.fail) === null || _a2 === void 0 ? void 0 : _a2.call(h, err);
      },
      complete(res) {
        var _a2;
        for (const h of set2)
          (_a2 = h.complete) === null || _a2 === void 0 ? void 0 : _a2.call(h, res);
      },
      returnValue(res) {
        let v = res;
        for (const h of set2) {
          if (!h.returnValue)
            continue;
          v = h.returnValue(v);
        }
        return v;
      }
    };
  }
  function reinstall(api) {
    const set2 = registry.get(api);
    if (!set2 || set2.size === 0)
      return;
    const fanout = buildFanout(set2);
    try {
      const uni2 = getUni$2();
      const prev = installedFanout.get(api);
      if (prev) {
        try {
          uni2.removeInterceptor(api, prev);
        } catch (_a2) {
        }
      }
      uni2.addInterceptor(api, fanout);
      installedFanout.set(api, fanout);
    } catch (_b2) {
    }
  }
  function getUni$2() {
    const raw = resolveUniRuntime();
    const u = raw != null && typeof raw === "object" ? raw : void 0;
    if (!u)
      throw new Error("[uni统计 2.0] uni interceptor API is not available");
    return u;
  }
  function __reset() {
    registry.clear();
    installedFanout.clear();
  }
  const interceptor = { add, __reset };
  function registerLoginInterceptor(reporter) {
    return interceptor.add("login", {
      complete() {
        reporter.report({ lt: LT.Event, custom: { e_n: "login" } });
      }
    });
  }
  function registerNavigationBarInterceptor() {
    return interceptor.add("setNavigationBarTitle", {
      invoke(args) {
        const a = args;
        if (a && "title" in a)
          setPageTitle(a.title);
      }
    });
  }
  function registerPaymentInterceptor(reporter) {
    return interceptor.add("requestPayment", {
      success() {
        reporter.report({ lt: LT.Event, custom: { e_n: "pay_success" } });
      },
      fail() {
        reporter.report({ lt: LT.Event, custom: { e_n: "pay_fail" } });
      }
    });
  }
  function registerShareInterceptor(reporter) {
    const fire = () => reporter.report({ lt: LT.Event, custom: { e_n: "share" } });
    return interceptor.add("share", {
      success() {
        fire();
      },
      fail() {
        fire();
      }
    });
  }
  function installAllInterceptors(reporter) {
    const unbinders = [
      registerLoginInterceptor(reporter),
      registerShareInterceptor(reporter),
      registerPaymentInterceptor(reporter),
      registerNavigationBarInterceptor()
    ];
    return () => {
      for (const u of unbinders) {
        try {
          u();
        } catch (_a2) {
        }
      }
    };
  }
  const KEY_DONE = "migration:done";
  const KEY_MAP = [
    ["__first__visit__time", "visit:fvts"],
    ["__last__visit__time", "visit:lvts"],
    ["__total__visit__count", "visit:tvc"]
  ];
  function getAppId() {
    const id = "__UNI__3D45D5E";
    if (id.length > 0)
      return id;
    return "default";
  }
  function readLegacyAggregate() {
    const u = resolveUniRuntime();
    if (!u || typeof u.getStorageSync !== "function")
      return null;
    const key = `${LEGACY_NAMESPACE_ROOT}:${getAppId()}`;
    const raw = tryRun(() => u.getStorageSync(key), null);
    if (raw && typeof raw === "object")
      return raw;
    return null;
  }
  let ran = false;
  function migrateLegacyData() {
    if (ran)
      return false;
    ran = true;
    const doneR = storage.safeRead(KEY_DONE);
    if (doneR.ok && doneR.value)
      return false;
    const legacy = readLegacyAggregate();
    if (!legacy) {
      storage.set(KEY_DONE, 1);
      return false;
    }
    let migrated = 0;
    for (let i = 0; i < KEY_MAP.length; i++) {
      const [oldKey, newKey] = KEY_MAP[i];
      if (!(oldKey in legacy))
        continue;
      const value = legacy[oldKey];
      const existing = storage.safeRead(newKey);
      if (existing.ok && existing.value !== void 0)
        continue;
      storage.set(newKey, value);
      migrated++;
    }
    storage.set(KEY_DONE, 1);
    if (migrated > 0) {
      logger.info("[uni统计 2.0] migrated legacy keys", migrated);
    }
    return migrated > 0;
  }
  function selectChannel(opts) {
    var _a2;
    const version = (_a2 = opts.version) !== null && _a2 !== void 0 ? _a2 : "image";
    const fallback = opts.fallbackToHttp !== false;
    if (version === "1") {
      if (opts.http && opts.http.available())
        return opts.http;
      return void 0;
    }
    if (version === "2") {
      if (opts.cloud && opts.cloud.available())
        return opts.cloud;
      if (!fallback) {
        logger.warn("[uni统计 2.0] 云函数上报不可用且已关闭 HTTP 兜底，本批已丢弃");
        return void 0;
      }
      if (opts.http && opts.http.available()) {
        logger.warn("[uni统计 2.0] 云函数上报不可用，已降级为 HTTP 上报");
        return opts.http;
      }
      logger.warn("[uni统计 2.0] 无可用上报线路");
      return void 0;
    }
    if (opts.image && opts.image.available())
      return opts.image;
    if (!fallback) {
      if (opts.image) {
        logger.warn("[uni统计 2.0] 统计上报线路不可用且已关闭 HTTP 兜底，本批已丢弃");
      }
      return void 0;
    }
    if (opts.http && opts.http.available()) {
      if (opts.image) {
        logger.warn("[uni统计 2.0] 统计上报线路不可用，已降级为 HTTP 上报");
      }
      return opts.http;
    }
    logger.warn("[uni统计 2.0] 无可用上报线路");
    return void 0;
  }
  const DEFAULT_RESULT = { net: "unknown", raw: "" };
  const NET_MAP = {
    wifi: "wifi",
    "2g": "2g",
    "3g": "3g",
    "4g": "4g",
    "5g": "5g",
    ethernet: "ethernet",
    none: "none",
    unknown: "unknown"
  };
  function getUni$1() {
    const u = resolveUniRuntime();
    return u != null && typeof u === "object" ? u : void 0;
  }
  function normalizeNet(raw) {
    var _a2;
    if (typeof raw !== "string" || raw.length === 0)
      return "unknown";
    return (_a2 = NET_MAP[raw.toLowerCase()]) !== null && _a2 !== void 0 ? _a2 : "unknown";
  }
  function getNet(timeoutMs = 1500) {
    return new Promise((resolve) => {
      const u = getUni$1();
      if (!u || typeof u.getNetworkType !== "function") {
        resolve(DEFAULT_RESULT);
        return;
      }
      let settled = false;
      const finish = (r) => {
        if (settled)
          return;
        settled = true;
        resolve(r);
      };
      const timer = setTimeout(() => finish(DEFAULT_RESULT), timeoutMs);
      tryRun(() => u.getNetworkType({
        success: (res) => {
          var _a2;
          clearTimeout(timer);
          const raw = (_a2 = res === null || res === void 0 ? void 0 : res.networkType) !== null && _a2 !== void 0 ? _a2 : "";
          finish({ net: normalizeNet(raw), raw });
        },
        fail: () => {
          clearTimeout(timer);
          finish(DEFAULT_RESULT);
        }
      }), void 0);
    });
  }
  function onChange(cb) {
    const u = getUni$1();
    if (!u || typeof u.onNetworkStatusChange !== "function") {
      return () => {
      };
    }
    const wrapped = (res) => {
      var _a2;
      const raw = (_a2 = res === null || res === void 0 ? void 0 : res.networkType) !== null && _a2 !== void 0 ? _a2 : "";
      const net = (res === null || res === void 0 ? void 0 : res.isConnected) === false ? "none" : normalizeNet(raw);
      tryRun(() => cb({ net, raw }), void 0);
    };
    tryRun(() => u.onNetworkStatusChange(wrapped), void 0);
    return () => {
      if (typeof u.offNetworkStatusChange === "function") {
        tryRun(() => u.offNetworkStatusChange(wrapped), void 0);
      }
    };
  }
  function isOfflineNetResult(r) {
    return r.net === "none";
  }
  function isNetworkOffline() {
    return __awaiter(this, void 0, void 0, function* () {
      const r = yield getNet();
      return isOfflineNetResult(r);
    });
  }
  function onNetworkOnline(cb) {
    return onChange((r) => {
      if (isOfflineNetResult(r))
        return;
      cb();
    });
  }
  const STORAGE_KEY$1 = "queue";
  const DEFAULT_SINGLE_EVENT_MAX_BYTES = SINGLE_EVENT_MAX_BYTES;
  const state = {
    bucket: {},
    lastFlushAt: 0
  };
  let intervalSec = REPORT_INTERVAL_SEC;
  let singleEventMaxBytes = DEFAULT_SINGLE_EVENT_MAX_BYTES;
  let maxEvents = QUEUE_MAX_EVENTS;
  let restored = false;
  let capacityWarned = false;
  function configure(opts) {
    if (typeof opts.intervalSec === "number" && opts.intervalSec >= 0) {
      intervalSec = Math.floor(opts.intervalSec);
    }
    if (typeof opts.singleEventMaxBytes === "number" && opts.singleEventMaxBytes > 0) {
      singleEventMaxBytes = Math.floor(opts.singleEventMaxBytes);
    }
    if (typeof opts.maxEvents === "number" && opts.maxEvents > 0) {
      maxEvents = Math.floor(opts.maxEvents);
    }
  }
  function enforceCapacity() {
    let total = size();
    if (total <= maxEvents) {
      capacityWarned = false;
      return;
    }
    const dropped = total - maxEvents;
    while (total > maxEvents) {
      let largestLt = "";
      let largestLen = 0;
      for (const lt of Object.keys(state.bucket)) {
        const len = state.bucket[lt].length;
        if (len > largestLen) {
          largestLen = len;
          largestLt = lt;
        }
      }
      if (!largestLt || largestLen === 0)
        break;
      state.bucket[largestLt].shift();
      if (state.bucket[largestLt].length === 0)
        delete state.bucket[largestLt];
      total--;
    }
    if (!capacityWarned) {
      capacityWarned = true;
      logger.warn("[uni统计 2.0] 上报队列超过容量上限，已丢弃最旧事件", "dropped=" + dropped, "limit=" + maxEvents);
    }
  }
  function persistBucket() {
    if (Object.keys(state.bucket).length === 0) {
      storage.remove(STORAGE_KEY$1);
      return;
    }
    try {
      storage.set(STORAGE_KEY$1, state.bucket);
    } catch (e) {
      logger.warn("[uni统计 2.0] queue persist failed", e);
    }
  }
  function restoreOnce() {
    if (restored)
      return;
    restored = true;
    const raw = storage.safeRead(STORAGE_KEY$1);
    if (!raw.ok || !raw.value || typeof raw.value !== "object")
      return;
    const persisted = raw.value;
    for (const lt of Object.keys(persisted)) {
      const arr = persisted[lt];
      if (!Array.isArray(arr) || arr.length === 0)
        continue;
      if (!state.bucket[lt])
        state.bucket[lt] = [];
      state.bucket[lt].push(...arr);
    }
  }
  function enqueue(data) {
    var _a2;
    if (!data || typeof data !== "object")
      return;
    const lt = String((_a2 = data.lt) !== null && _a2 !== void 0 ? _a2 : "");
    if (!lt) {
      logger.warn("[uni统计 2.0] enqueue dropped: missing lt", data);
      return;
    }
    let serialized = "";
    try {
      serialized = JSON.stringify(data);
    } catch (e) {
      logger.warn("[uni统计 2.0] enqueue dropped: stringify failed", e);
      return;
    }
    if (serialized.length > singleEventMaxBytes) {
      logger.warn("[uni统计 2.0] enqueue dropped: single event too large", "lt=" + lt, "bytes=" + serialized.length, "limit=" + singleEventMaxBytes);
      return;
    }
    restoreOnce();
    if (!state.bucket[lt])
      state.bucket[lt] = [];
    state.bucket[lt].push(data);
    enforceCapacity();
    persistBucket();
  }
  function shouldFlush(force = false) {
    if (force)
      return true;
    if (intervalSec <= 0)
      return true;
    const elapsedSec = (nowMs() - state.lastFlushAt) / 1e3;
    return elapsedSec >= intervalSec;
  }
  function flush() {
    restoreOnce();
    const lts = Object.keys(state.bucket);
    if (lts.length === 0)
      return void 0;
    const snapshot = state.bucket;
    state.bucket = {};
    state.lastFlushAt = nowMs();
    storage.remove(STORAGE_KEY$1);
    return snapshot;
  }
  function rollback(snapshot) {
    if (!snapshot)
      return;
    for (const lt of Object.keys(snapshot)) {
      const arr = snapshot[lt];
      if (!Array.isArray(arr) || arr.length === 0)
        continue;
      if (!state.bucket[lt])
        state.bucket[lt] = [];
      state.bucket[lt] = arr.concat(state.bucket[lt]);
    }
    enforceCapacity();
    persistBucket();
  }
  function size() {
    let n2 = 0;
    for (const lt of Object.keys(state.bucket)) {
      n2 += state.bucket[lt].length;
    }
    return n2;
  }
  const STORAGE_KEY = "retry:queue";
  const DEFAULT_MAX_ITEMS = 50;
  const DEFAULT_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1e3;
  const DEFAULT_MAX_ATTEMPTS = RETRY_MAX_ATTEMPTS;
  const config = {
    maxItems: DEFAULT_MAX_ITEMS,
    maxAgeMs: DEFAULT_MAX_AGE_MS,
    maxAttempts: DEFAULT_MAX_ATTEMPTS
  };
  function readQueue() {
    const raw = storage.safeRead(STORAGE_KEY);
    if (!raw.ok || !Array.isArray(raw.value))
      return [];
    return raw.value.filter((it) => it && typeof it.id === "string" && it.payload && typeof it.payload === "object");
  }
  function writeQueue(items) {
    if (items.length === 0) {
      storage.remove(STORAGE_KEY);
      return;
    }
    storage.set(STORAGE_KEY, items);
  }
  function genId(payload) {
    if (payload._id)
      return payload._id;
    return "r-" + nowMs().toString(36) + "-" + Math.random().toString(36).slice(2, 6);
  }
  function persist(payload) {
    if (!payload)
      return void 0;
    const id = genId(payload);
    const items = readQueue();
    if (items.some((it) => it.id === id)) {
      return id;
    }
    const item = {
      id,
      payload: Object.assign({}, payload, { _id: id }),
      createdAt: nowMs(),
      attempts: 0
    };
    items.push(item);
    while (items.length > config.maxItems) {
      const dropped = items.shift();
      logger.warn("[uni统计 2.0] retry queue overflow, drop oldest", dropped === null || dropped === void 0 ? void 0 : dropped.id);
    }
    writeQueue(items);
    return id;
  }
  function loadAll() {
    const items = readQueue();
    if (items.length === 0)
      return [];
    const cutoff = nowMs() - config.maxAgeMs;
    const alive = [];
    for (const it of items) {
      if (it.createdAt < cutoff) {
        logger.warn("[uni统计 2.0] retry item expired, drop", it.id);
        continue;
      }
      alive.push(it);
    }
    if (alive.length !== items.length)
      writeQueue(alive);
    return alive.map((it) => it.payload);
  }
  function ack(id) {
    if (!id)
      return;
    const items = readQueue();
    const next = items.filter((it) => it.id !== id);
    if (next.length === items.length)
      return;
    writeQueue(next);
  }
  function markAttempt(id) {
    if (!id)
      return;
    const items = readQueue();
    let nextItems = null;
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      if (it.id !== id)
        continue;
      it.attempts++;
      if (it.attempts >= config.maxAttempts) {
        logger.warn("[uni统计 2.0] retry item exceeded maxAttempts, drop as dead letter", id, "attempts=" + it.attempts);
        nextItems = items.slice(0, i).concat(items.slice(i + 1));
      } else {
        nextItems = items;
      }
      break;
    }
    if (nextItems)
      writeQueue(nextItems);
  }
  let instance = null;
  class StatApp {
    constructor() {
      this.installed = false;
      this.statVersion = "image";
    }
    static getInstance() {
      if (!instance)
        instance = new StatApp();
      return instance;
    }
    /**
     * 一次性装配。重复调用直接返回。
     *
     * @param config 业务配置；缺省值兼容私有版默认行为。
     * @param overrides 测试钩子。
     */
    install(config2 = {}, overrides = {}) {
      var _a2, _b2, _c, _d, _e;
      if (this.installed)
        return;
      const cfg = this.normalizeConfig(config2);
      this.config = cfg;
      this.statVersion = cfg.version;
      tryRun(() => configure$1({
        backgroundTimeoutSec: cfg.backgroundTimeoutSec,
        pageInactiveTimeoutSec: cfg.pageInactiveTimeoutSec
      }), void 0);
      tryRun(() => configure({ intervalSec: cfg.reportIntervalSec }), void 0);
      if (!overrides.skipMigration) {
        tryRun(() => migrateLegacyData(), false);
      }
      tryRun(() => loadVisitSnapshot(), void 0);
      this.httpChannel = (_b2 = (_a2 = overrides.channels) === null || _a2 === void 0 ? void 0 : _a2.http) !== null && _b2 !== void 0 ? _b2 : createHttpChannel({ ut: getPlatform(), maxRetries: HTTP_MAX_RETRIES });
      if (overrides.channels && "cloud" in overrides.channels) {
        this.cloudChannel = (_c = overrides.channels.cloud) !== null && _c !== void 0 ? _c : void 0;
      } else if (this.statVersion === "2") {
        this.cloudChannel = createCloudChannel({ maxRetries: CLOUD_MAX_RETRIES });
      } else {
        this.cloudChannel = void 0;
      }
      if (overrides.channels && "image" in overrides.channels) {
        this.imageChannel = (_d = overrides.channels.image) !== null && _d !== void 0 ? _d : void 0;
      } else if (this.statVersion === "image") {
        this.imageChannel = createImageChannel({
          host: IMAGE_REPORT_DEFAULTS.host,
          projectId: IMAGE_REPORT_DEFAULTS.projectId,
          topicId: IMAGE_REPORT_DEFAULTS.topicId,
          maxRetries: IMAGE_MAX_RETRIES,
          ut: getPlatform(),
          rawPlatform: getRawPlatform()
        });
      } else {
        this.imageChannel = void 0;
      }
      this.collectorDeps = this.buildCollectorDeps(cfg, (_e = overrides.collectorDepsPatch) !== null && _e !== void 0 ? _e : {});
      this.collector = createCollector(this.collectorDeps);
      if (!overrides.skipInterceptors) {
        const c = this.collector;
        this.uninstallInterceptors = tryRun(() => installAllInterceptors({ report: (i) => c.report(i) }), void 0);
      }
      if (!overrides.skipRecoverRetry) {
        void this.collector.recoverRetry().catch((e) => logger.warn("[uni统计 2.0] recoverRetry failed", e));
      }
      this.uninstallNetworkWatch = tryRun(() => onNetworkOnline(() => {
        const c = this.collector;
        if (!c)
          return;
        void c.recoverRetry().catch((e) => logger.warn("[uni统计 2.0] recoverRetry on online failed", e));
        void c.flush(true).catch((e) => logger.warn("[uni统计 2.0] flush on online failed", e));
      }), void 0);
      this.installed = true;
    }
    /**
     * 业务侧 `uni.report(type, value)` 入口。
     *
     * 兼容私有版语义：
     *   - `type === 'title'` → 写 reportTitle，不发事件；下次 lt=11 / lt=3 携带 `ttc`。
     *   - 其他 type → 自定义事件 lt=21，custom `{ e_n: type, e_v: value }`。
     */
    report(type, value) {
      if (!this.installed || !this.collector)
        return;
      if (type === "title") {
        setReportTitle(value);
        return;
      }
      const ev = typeof value === "object" && value !== null ? tryRun(() => JSON.stringify(value), "") : value === void 0 ? "" : String(value);
      this.collector.report({
        lt: LT.Event,
        custom: { e_n: type, e_v: ev }
      });
    }
    /** 上报 onError 捕获的错误。 */
    reportError(err) {
      var _a2;
      if (!this.installed || !this.collector)
        return;
      const errMsg = err instanceof Error ? `${err.name}: ${err.message}
${(_a2 = err.stack) !== null && _a2 !== void 0 ? _a2 : ""}` : typeof err === "string" ? err : tryRun(() => JSON.stringify(err), "");
      this.collector.report({ lt: LT.Error, errMsg });
    }
    /** 取 collector，供 lifecycleHooks 调度生命周期事件。 */
    getCollector() {
      return this.collector;
    }
    /** 取 deps（测试用）。 */
    getDeps() {
      return this.collectorDeps;
    }
    /** 是否已 install。 */
    isInstalled() {
      return this.installed;
    }
    /** 当前协议版本。 */
    getStatVersion() {
      return this.statVersion;
    }
    /** 当前生效配置（含默认值合并），测试用。 */
    getConfig() {
      return this.config;
    }
    /**
     * 卸载（测试 / hot reload）。
     *
     * 解绑全部拦截器、清空内部句柄。**不**清外部模块（queue/visit/session）状态，
     * 那些由各自的 `__reset*` 在测试 setup 中处理。
     */
    uninstall() {
      if (this.uninstallInterceptors) {
        tryRun(() => this.uninstallInterceptors(), void 0);
      }
      this.uninstallInterceptors = void 0;
      if (this.uninstallNetworkWatch) {
        tryRun(() => this.uninstallNetworkWatch(), void 0);
      }
      this.uninstallNetworkWatch = void 0;
      if (this.collector) {
        tryRun(() => this.collector.destroy(), void 0);
      }
      this.collector = void 0;
      this.collectorDeps = void 0;
      this.httpChannel = void 0;
      this.cloudChannel = void 0;
      this.imageChannel = void 0;
      this.config = void 0;
      this.installed = false;
    }
    /**
     * 解析上行渠道字段 `ch`。
     *
     * App 渠道包标识只能以原生运行时为准：`plus.runtime.channel`。
     * `manifest.uniStatistics.ch` 是静态配置，不能区分同一项目打出的多渠道包。
     * 非 App 端没有 `plus.runtime.channel` 语义，保留手动 install 传入 `ch` 的能力。
     */
    resolveChannel(explicit) {
      if (isApp()) {
        return getAppChannel();
      }
      if (typeof explicit === "string" && explicit.length > 0) {
        return explicit;
      }
      return "";
    }
    resolveFirstFlushDeferMs() {
      if (getRawPlatform() === "mp-weixin" && MP_WEIXIN_USE_PRELOAD_ASSETS_REPORT) {
        return MP_WEIXIN_PRELOAD_FIRST_FLUSH_DELAY_MS;
      }
      if (isApp() && !getAppChannel()) {
        return APP_CHANNEL_FIRST_FLUSH_DELAY_MS;
      }
      return 0;
    }
    normalizeConfig(c) {
      var _a2, _b2, _c, _d;
      return {
        ak: (_a2 = c.ak) !== null && _a2 !== void 0 ? _a2 : getAppId$1(),
        v: c.v,
        ch: this.resolveChannel(c.ch),
        version: (_b2 = c.version) !== null && _b2 !== void 0 ? _b2 : "image",
        backgroundTimeoutSec: (_c = c.backgroundTimeoutSec) !== null && _c !== void 0 ? _c : 300,
        pageInactiveTimeoutSec: (_d = c.pageInactiveTimeoutSec) !== null && _d !== void 0 ? _d : 1800,
        reportIntervalSec: typeof c.reportIntervalSec === "number" ? c.reportIntervalSec : REPORT_INTERVAL_SEC,
        // collectItems 默认值与私有版严格对齐：push 默认关闭、页面日志默认开启
        enablePush: c.enablePush === true,
        enablePageLog: c.enablePageLog !== false
      };
    }
    /**
     * 构建 collector 依赖。所有 adapter 调用都包了 `tryRun`，避免单端缺失 API 导致
     * install 失败。
     */
    buildCollectorDeps(cfg, patch) {
      const platformShort = getPlatform();
      const builder = createStatDataBuilder({
        config: {
          ak: cfg.ak,
          usv: STAT_VERSION_PUBLIC,
          v: cfg.v,
          get ch() {
            return isApp() ? getAppChannel() : cfg.ch;
          }
        },
        platform: {
          ut: platformShort
        },
        system: tryRun(() => getSystemInfo(), {
          brand: "",
          md: "",
          sv: "",
          v: "",
          ut: "unknown",
          appVersion: "",
          appWgtVersion: "",
          mpvHostVersion: "",
          on: "",
          sdkVersion: "",
          statusBarHeight: 0,
          osP: ""
        }),
        locale: tryRun(() => getLocaleAndScreen(), {
          lang: "",
          ww: 0,
          wh: 0,
          sw: 0,
          sh: 0,
          pr: 1
        }),
        device: {
          // 惰性解析：每次 build 时再调 getUuid()，避免 install 过早（uni 运行时未就绪）冻结临时值。
          get uuid() {
            return tryRun(() => getUuid(), "");
          }
        },
        net: { net: "unknown", raw: "" },
        location: { lat: "", lng: "", ok: false },
        pkg: tryRun(() => getPackageInfo(), {
          mpn: "",
          tdaid: "",
          pkn: "",
          an: ""
        }),
        web: tryRun(() => getWebInfo(), { domain: "" })
      });
      const base = {
        builder,
        queue: {
          enqueue,
          flush,
          rollback,
          shouldFlush
        },
        serializer: { handleData },
        selectChannel: () => selectChannel({
          version: this.statVersion,
          http: this.httpChannel,
          cloud: this.cloudChannel,
          image: this.imageChannel
        }),
        retry: {
          persist,
          loadAll,
          ack,
          markAttempt
        },
        visit: {
          commitVisitOnAck,
          rollbackPendingVisit
        },
        session: {
          getSnapshot,
          nextSeq,
          touch
        },
        config: { usv: STAT_VERSION_PUBLIC },
        resolveUploadFields: () => {
          const ch = getAppChannel();
          return ch ? { ch } : {};
        },
        nowMs,
        nowSec,
        firstFlushDeferMs: this.resolveFirstFlushDeferMs(),
        isNetworkOffline
      };
      return Object.assign(base, patch);
    }
  }
  function getStatApp() {
    return StatApp.getInstance();
  }
  function parseInjectedUniStatistics() {
    const raw = "{}";
    const trimmed = raw.trim();
    if (!trimmed || trimmed === "undefined")
      return void 0;
    try {
      const obj = JSON.parse(trimmed);
      if (!obj || typeof obj !== "object" || Array.isArray(obj))
        return void 0;
      return obj;
    } catch (_e) {
      return void 0;
    }
  }
  function readManifestStatConfig() {
    try {
      const obj = parseInjectedUniStatistics();
      if (!obj)
        return void 0;
      const cfg = {};
      if (obj.channelVersion != null) {
        const v = String(obj.channelVersion);
        if (v === "1" || v === "2" || v === "image")
          cfg.version = v;
      }
      const bg = pickPositiveNumber(obj.backgroundTimeout, obj.backgroundTimeoutSec);
      if (bg !== void 0)
        cfg.backgroundTimeoutSec = bg;
      const pi = pickPositiveNumber(obj.pageInactiveTimeout, obj.pageInactiveTimeoutSec);
      if (pi !== void 0)
        cfg.pageInactiveTimeoutSec = pi;
      const ri = pickNonNegativeNumber(obj.reportInterval, obj.reportIntervalSec);
      if (ri !== void 0)
        cfg.reportIntervalSec = ri;
      if (obj.collectItems && typeof obj.collectItems === "object") {
        const items = obj.collectItems;
        if (typeof items.uniPushClientID === "boolean") {
          cfg.enablePush = items.uniPushClientID;
        }
        if (typeof items.uniStatPageLog === "boolean") {
          cfg.enablePageLog = items.uniStatPageLog;
        }
      }
      return Object.keys(cfg).length > 0 ? cfg : void 0;
    } catch (e) {
      logger.warn("[uni统计 2.0] readManifestStatConfig failed", e);
      return void 0;
    }
  }
  function normalizePositiveNumber(value) {
    if (typeof value === "number") {
      return value > 0 ? value : void 0;
    }
    if (typeof value === "string") {
      const t = value.trim();
      if (t === "")
        return void 0;
      const n2 = Number(t);
      if (Number.isFinite(n2) && n2 > 0)
        return n2;
    }
    return void 0;
  }
  function normalizeNonNegativeNumber(value) {
    if (typeof value === "number") {
      return value >= 0 ? value : void 0;
    }
    if (typeof value === "string") {
      const t = value.trim();
      if (t === "")
        return void 0;
      const n2 = Number(t);
      if (Number.isFinite(n2) && n2 >= 0)
        return n2;
    }
    return void 0;
  }
  function pickPositiveNumber(...candidates) {
    for (const c of candidates) {
      const n2 = normalizePositiveNumber(c);
      if (n2 !== void 0)
        return n2;
    }
    return void 0;
  }
  function pickNonNegativeNumber(...candidates) {
    for (const c of candidates) {
      const n2 = normalizeNonNegativeNumber(c);
      if (n2 !== void 0)
        return n2;
    }
    return void 0;
  }
  function getUni() {
    const u = resolveUniRuntime();
    return u != null && typeof u === "object" ? u : void 0;
  }
  const UNI_HOOK_RETRY_MAX = 20;
  const UNI_HOOK_RETRY_MS = 50;
  let vueMixinMounted = false;
  let vueMixinRetryTimer;
  let bootstrapped = false;
  let uniHookRetryTimer;
  function installPublicStat(opts = {}) {
    if (bootstrapped)
      return;
    bootstrapped = true;
    const fromManifest = readManifestStatConfig();
    const finalConfig = Object.assign({}, fromManifest, opts.config);
    const app = getStatApp();
    tryRun(() => app.install(finalConfig, opts.overrides), void 0);
    tryRun(() => {
      var _a2, _b2, _c;
      const cfgBoot = app.getConfig();
      const appName = "Shopper电商";
      const injected = parseInjectedUniStatistics();
      const bootBase = {
        channel: (_a2 = cfgBoot === null || cfgBoot === void 0 ? void 0 : cfgBoot.version) !== null && _a2 !== void 0 ? _a2 : "image",
        reportIntervalSec: (_b2 = cfgBoot === null || cfgBoot === void 0 ? void 0 : cfgBoot.reportIntervalSec) !== null && _b2 !== void 0 ? _b2 : 0,
        ak: (_c = cfgBoot === null || cfgBoot === void 0 ? void 0 : cfgBoot.ak) !== null && _c !== void 0 ? _c : "",
        appName,
        debugFromManifest: "false" === true
      };
      if (injected != null) {
        if (injected.backgroundTimeout != null || injected.backgroundTimeoutSec != null) {
          bootBase.backgroundTimeoutSec = cfgBoot === null || cfgBoot === void 0 ? void 0 : cfgBoot.backgroundTimeoutSec;
        }
        if (injected.pageInactiveTimeout != null || injected.pageInactiveTimeoutSec != null) {
          bootBase.pageInactiveTimeoutSec = cfgBoot === null || cfgBoot === void 0 ? void 0 : cfgBoot.pageInactiveTimeoutSec;
        }
      }
      logBoot(Object.assign({}, bootBase, { vueMode: "Vue3" }));
    }, void 0);
    const finishLifecycleInstall = () => {
      var _a2, _b2;
      const cfg = app.getConfig();
      const lifecycleOpts = Object.assign({}, {
        enablePush: (_a2 = cfg === null || cfg === void 0 ? void 0 : cfg.enablePush) !== null && _a2 !== void 0 ? _a2 : false,
        enablePageLog: (_b2 = cfg === null || cfg === void 0 ? void 0 : cfg.enablePageLog) !== null && _b2 !== void 0 ? _b2 : true
      }, opts.lifecycle);
      const { mixin } = bindLifecycle(app, lifecycleOpts);
      if (!opts.skipVueMixin) {
        tryRun(() => mountVueMixin(mixin), void 0);
      }
      if (!opts.skipUniReport) {
        tryRun(() => mountUniReport(app), void 0);
      }
      if (shouldBindUniAppLifecycle() && !tryBindUniAppLifecycle(app, lifecycleOpts)) {
        scheduleUniAppHookRetry(() => tryBindUniAppLifecycle(app, lifecycleOpts));
      }
    };
    finishLifecycleInstall();
  }
  function scheduleUniAppHookRetry(tryBind) {
    if (uniHookRetryTimer) {
      clearTimeout(uniHookRetryTimer);
      uniHookRetryTimer = void 0;
    }
    let attempts = 0;
    const tick = () => {
      if (tryBind())
        return;
      if (++attempts >= UNI_HOOK_RETRY_MAX) {
        logger.warn("[uni统计 2.0] Vue3 小程序：uni.onAppShow 暂不可用，应用前后台统计可能缺失");
        return;
      }
      uniHookRetryTimer = setTimeout(tick, UNI_HOOK_RETRY_MS);
    };
    uniHookRetryTimer = setTimeout(tick, UNI_HOOK_RETRY_MS);
  }
  function tryRegisterVueAppMixin(mixin) {
    try {
      ;
      uni.onCreateVueApp((vueApp) => {
        tryRun(() => vueApp.mixin(mixin), void 0);
      });
      return true;
    } catch (_e) {
    }
    const u = getUni();
    if (u && typeof u.onCreateVueApp === "function") {
      u.onCreateVueApp((vueApp) => {
        tryRun(() => vueApp.mixin(mixin), void 0);
      });
      return true;
    }
    return false;
  }
  function mountVueMixin(mixin) {
    if (vueMixinMounted)
      return;
    if (tryRegisterVueAppMixin(mixin)) {
      vueMixinMounted = true;
      return;
    }
    scheduleVueAppMixinRetry(mixin);
  }
  function scheduleVueAppMixinRetry(mixin) {
    if (vueMixinMounted)
      return;
    if (vueMixinRetryTimer)
      return;
    let attempts = 0;
    const tick = () => {
      vueMixinRetryTimer = void 0;
      if (vueMixinMounted)
        return;
      if (tryRegisterVueAppMixin(mixin)) {
        vueMixinMounted = true;
        return;
      }
      if (++attempts >= UNI_HOOK_RETRY_MAX) {
        if (!vueMixinMounted) {
          logger.warn("[uni统计 2.0] Vue3: onCreateVueApp 在重试后仍不可用，页面级 mixin 未注入");
        }
        return;
      }
      vueMixinRetryTimer = setTimeout(tick, UNI_HOOK_RETRY_MS);
    };
    vueMixinRetryTimer = setTimeout(tick, UNI_HOOK_RETRY_MS);
  }
  function mountUniReport(app) {
    var _a2;
    const g = getGlobalObject();
    const u = (_a2 = getUni()) !== null && _a2 !== void 0 ? _a2 : g.uni;
    if (!u || typeof u !== "object")
      return;
    u.report = (type, value) => {
      app.report(type, value);
    };
  }
  installPublicStat();
  setupMock();
  function createApp() {
    const app = vue.createVueApp(App);
    setupStore(app);
    return { app };
  }
  const { app: __app__, Vuex: __Vuex__, Pinia: __Pinia__ } = createApp();
  uni.Vuex = __Vuex__;
  uni.Pinia = __Pinia__;
  __app__.provide("__globalStyles", __uniConfig.styles);
  __app__._component.mpType = "app";
  __app__._component.render = () => {
  };
  __app__.mount("#app");
})(Vue);
