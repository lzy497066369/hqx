<script setup lang="ts">
import { reactive, shallowRef } from 'vue';
import { useRoute } from 'vue-router';

import { Page } from '@vben/common-ui';
import { Button, Form, FormItem, Input, InputPassword, message } from 'antdv-next';

import { createSsoSessionApi } from '#/api';

const route = useRoute();
const loading = shallowRef(false);
const form = reactive({ password: '', username: '' });

function resolveReturnTo(): string {
  const value = Array.isArray(route.query.return_to) ? route.query.return_to[0] : route.query.return_to;
  if (!value?.startsWith('/oauth/authorize?')) return '/iam/overview';
  const issuer = String(import.meta.env.VITE_IAM_ISSUER || window.location.origin).replace(/\/$/, '');
  return `${issuer}${value}`;
}

async function login() {
  if (!form.username.trim() || !form.password) { message.error('请输入账号和密码'); return; }
  loading.value = true;
  try {
    await createSsoSessionApi({ password: form.password, username: form.username.trim() });
    window.location.assign(resolveReturnTo());
  } finally { loading.value = false; }
}
</script>
<template><Page auto-content-height><main class="oauth-login"><section class="oauth-login__panel"><div><div class="oauth-login__eyebrow">IAM / SSO</div><h1>统一登录</h1><p>使用统一账号继续访问已授权业务系统。</p></div><Form layout="vertical"><FormItem label="账号" required><Input v-model:value="form.username" autocomplete="username" /></FormItem><FormItem label="密码" required><InputPassword v-model:value="form.password" autocomplete="current-password" /></FormItem><Button block html-type="button" @click="login" :loading="loading" type="primary">继续</Button></Form></section></main></Page></template>
<style scoped>.oauth-login{display:grid;min-height:100%;place-items:center;padding:24px;background:#f6f8fb}.oauth-login__panel{display:grid;gap:28px;width:min(100%,420px);padding:32px;background:#fff;border:1px solid #d9e1e8;border-radius:8px}.oauth-login__eyebrow{color:#0f766e;font-size:14px;font-weight:600}.oauth-login h1{margin:8px 0 0;color:#172033;font-size:24px;font-weight:600}.oauth-login p{margin:8px 0 0;color:#667085;font-size:14px;line-height:1.6}</style>
