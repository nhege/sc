/*
 * Clash Party (mihomo-party) / Clash Verge Rev 独立覆写 —— 纯分流规则与地区策略组
 * 用途：把悦通 43 个 rule-provider / 分流规则 / 地区与策略分组，套到任意订阅或自建单节点上
 * 特点：
 *   - 独立运行：不注入任何家宽链式节点，自动加固 direct-nameserver 直连 DNS 防解析失败
 *   - 兼容叠加：与 clash-chain-override.js 可按任意顺序叠加（自动识别并保留「🤖 AI 固定出口」，防止链式节点成环）
 *   - 下载修复：不置顶 RULE-SET,china,DIRECT；内置 Google Play / Telegram 核心域名与 CIDR 保底；默认关闭海外 QUIC 拦截
 *
 * 用法：覆写 → 新建 → 类型 JavaScript → 粘贴全文 → 保存 → 挂到订阅卡片
 */

const YUE_PROVIDERS = {
 "work": {
  "type": "http",
  "behavior": "domain",
  "interval": 21600,
  "url": "https://geo.yuetong.app/yue/work.domain.yaml",
  "path": "./ruleset/work.domain.yaml"
 },
 "development": {
  "type": "http",
  "behavior": "domain",
  "interval": 21600,
  "url": "https://geo.yuetong.app/yue/development.domain.yaml",
  "path": "./ruleset/development.domain.yaml"
 },
 "meetings": {
  "type": "http",
  "behavior": "domain",
  "interval": 21600,
  "url": "https://geo.yuetong.app/yue/meetings.domain.yaml",
  "path": "./ruleset/meetings.domain.yaml"
 },
 "microsoft365": {
  "type": "http",
  "behavior": "domain",
  "interval": 21600,
  "url": "https://geo.yuetong.app/yue/microsoft365.domain.yaml",
  "path": "./ruleset/microsoft365.domain.yaml"
 },
 "microsoft365-ip": {
  "type": "http",
  "behavior": "ipcidr",
  "interval": 21600,
  "url": "https://geo.yuetong.app/yue/microsoft365.ip.yaml",
  "path": "./ruleset/microsoft365.ip.yaml"
 },
 "ads": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/category-ads-all.mrs",
  "path": "./ruleset/ads.mrs"
 },
 "ai": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 21600,
  "url": "https://geo.yuetong.app/geo/geosite/category-ai-!cn.mrs",
  "path": "./ruleset/ai.mrs"
 },
 "bing": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/bing.mrs",
  "path": "./ruleset/bing.mrs"
 },
 "apple": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/apple.mrs",
  "path": "./ruleset/apple.mrs"
 },
 "microsoft": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/microsoft.mrs",
  "path": "./ruleset/microsoft.mrs"
 },
 "amazon": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/amazon.mrs",
  "path": "./ruleset/amazon.mrs"
 },
 "youtube": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/youtube.mrs",
  "path": "./ruleset/youtube.mrs"
 },
 "netflix": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/netflix.mrs",
  "path": "./ruleset/netflix.mrs"
 },
 "disney": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/disney.mrs",
  "path": "./ruleset/disney.mrs"
 },
 "spotify": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/spotify.mrs",
  "path": "./ruleset/spotify.mrs"
 },
 "tiktok": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/tiktok.mrs",
  "path": "./ruleset/tiktok.mrs"
 },
 "twitch": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/twitch.mrs",
  "path": "./ruleset/twitch.mrs"
 },
 "bahamut": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/bahamut.mrs",
  "path": "./ruleset/bahamut.mrs"
 },
 "primevideo": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/primevideo.mrs",
  "path": "./ruleset/primevideo.mrs"
 },
 "hbo": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/hbo.mrs",
  "path": "./ruleset/hbo.mrs"
 },
 "bilibili": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/bilibili.mrs",
  "path": "./ruleset/bilibili.mrs"
 },
 "globalmedia": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/category-media.mrs",
  "path": "./ruleset/globalmedia.mrs"
 },
 "chinamedia": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/category-media-cn.mrs",
  "path": "./ruleset/chinamedia.mrs"
 },
 "telegram": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/telegram.mrs",
  "path": "./ruleset/telegram.mrs"
 },
 "telegramips": {
  "type": "http",
  "behavior": "ipcidr",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geoip/telegram.mrs",
  "path": "./ruleset/telegramips.mrs"
 },
 "twitter": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/twitter.mrs",
  "path": "./ruleset/twitter.mrs"
 },
 "facebook": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/facebook.mrs",
  "path": "./ruleset/facebook.mrs"
 },
 "instagram": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/instagram.mrs",
  "path": "./ruleset/instagram.mrs"
 },
 "discord": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/discord.mrs",
  "path": "./ruleset/discord.mrs"
 },
 "whatsapp": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/whatsapp.mrs",
  "path": "./ruleset/whatsapp.mrs"
 },
 "line": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/line.mrs",
  "path": "./ruleset/line.mrs"
 },
 "reddit": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/reddit.mrs",
  "path": "./ruleset/reddit.mrs"
 },
 "linkedin": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/linkedin.mrs",
  "path": "./ruleset/linkedin.mrs"
 },
 "google": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/google.mrs",
  "path": "./ruleset/google.mrs"
 },
 "github": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/github.mrs",
  "path": "./ruleset/github.mrs"
 },
 "steam": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/steam.mrs",
  "path": "./ruleset/steam.mrs"
 },
 "epic": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/epicgames.mrs",
  "path": "./ruleset/epic.mrs"
 },
 "game": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/category-games.mrs",
  "path": "./ruleset/game.mrs"
 },
 "proxy": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/gfw.mrs",
  "path": "./ruleset/proxy.mrs"
 },
 "china": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/cn.mrs",
  "path": "./ruleset/china.mrs"
 },
 "chinaips": {
  "type": "http",
  "behavior": "ipcidr",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geoip/cn.mrs",
  "path": "./ruleset/chinaips.mrs"
 },
 "lan": {
  "type": "http",
  "behavior": "domain",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geosite/private.mrs",
  "path": "./ruleset/lan.mrs"
 },
 "lanips": {
  "type": "http",
  "behavior": "ipcidr",
  "format": "mrs",
  "proxy": "DIRECT",
  "size-limit": 33554432,
  "interval": 86400,
  "url": "https://geo.yuetong.app/geo/geoip/private.mrs",
  "path": "./ruleset/lanips.mrs"
 }
};

const YUE_RULES = [
 "DOMAIN,sso.yuetoto.com,DIRECT",
 "DOMAIN-SUFFIX,zoom.com.cn,DIRECT",
 "DOMAIN-SUFFIX,meeting.tencent.com,DIRECT",
 "DOMAIN,dl.steam.clngaa.com,DIRECT",
 "DOMAIN,dl.steam.ksyna.com,DIRECT",
 "DOMAIN,st.dl.bscstorage.net,DIRECT",
 "DOMAIN,st.dl.eccdnx.com,DIRECT",
 "DOMAIN,st.dl.pinyuncloud.com,DIRECT",
 "DOMAIN,steampipe.steamcontent.tnkjmec.com,DIRECT",
 "AND,((NETWORK,UDP),(DST-PORT,123)),DIRECT",
 "DOMAIN-SUFFIX,yuetong.online,兜底分流",
 "DOMAIN-SUFFIX,yuetoto.net,兜底分流",
 "DOMAIN-SUFFIX,yuetong.app,DIRECT",
 "DOMAIN-SUFFIX,xn--jdu596h.com,DIRECT",
 "DOMAIN-SUFFIX,yue.to,兜底分流",
 "DOMAIN-SUFFIX,yuebao.website,兜底分流",
 "DOMAIN-SUFFIX,edgemetrics.dev,兜底分流",
 "RULE-SET,lan,DIRECT",
 "RULE-SET,lanips,DIRECT,no-resolve",
 "RULE-SET,ads,REJECT",
 "DOMAIN,login.steampowered.com,游戏平台",
 "DOMAIN,store.steampowered.com,游戏平台",
 "DOMAIN-SUFFIX,steam-chat.com,游戏平台",
 "DOMAIN-SUFFIX,steamcommunity.com,游戏平台",
 "DOMAIN,antigravity-pa.googleapis.com,AI",
 "DOMAIN,antigravity.googleapis.com,AI",
 "DOMAIN,cloud-agent-artifacts.s3.us-east-1.amazonaws.com,AI",
 "DOMAIN,cloudaicompanion.googleapis.com,AI",
 "DOMAIN,cloudcode-pa.googleapis.com,AI",
 "DOMAIN,copilot-proxy.githubusercontent.com,AI",
 "DOMAIN,copilot-workspace.githubnext.com,AI",
 "DOMAIN,copilotprodattachments.blob.core.windows.net,AI",
 "DOMAIN,cue-app.go.link,AI",
 "DOMAIN,geminiweb-pa.clients6.google.com,AI",
 "DOMAIN,manus.go.link,AI",
 "DOMAIN,notebooklm-pa.googleapis.com,AI",
 "DOMAIN,notebooklm.googleapis.com,AI",
 "DOMAIN,o33249.ingest.sentry.io,AI",
 "DOMAIN,openaiapi-site.azureedge.net,AI",
 "DOMAIN,openaicom-api-bdcpf8c6d2e9atf6.z01.azurefd.net,AI",
 "DOMAIN,openaicom.imgix.net,AI",
 "DOMAIN,openaicomproductionae4b.blob.core.windows.net,AI",
 "DOMAIN,production-openaicom-storage.azureedge.net,AI",
 "DOMAIN,servd-anthropic-website.b-cdn.net,AI",
 "DOMAIN-SUFFIX,abacus.ai,AI",
 "DOMAIN-SUFFIX,ai.google.dev,AI",
 "DOMAIN-SUFFIX,ai.studio,AI",
 "DOMAIN-SUFFIX,aistudio.google.com,AI",
 "DOMAIN-SUFFIX,anthropic.com,AI",
 "DOMAIN-SUFFIX,antigravity-unleash.goog,AI",
 "DOMAIN-SUFFIX,antigravity.google,AI",
 "DOMAIN-SUFFIX,arena.ai,AI",
 "DOMAIN-SUFFIX,bard.google.com,AI",
 "DOMAIN-SUFFIX,bolt.new,AI",
 "DOMAIN-SUFFIX,character.ai,AI",
 "DOMAIN-SUFFIX,chat.com,AI",
 "DOMAIN-SUFFIX,chatgpt.com,AI",
 "DOMAIN-SUFFIX,chatgpt.livekit.cloud,AI",
 "DOMAIN-SUFFIX,clau.de,AI",
 "DOMAIN-SUFFIX,claude.ai,AI",
 "DOMAIN-SUFFIX,claude.com,AI",
 "DOMAIN-SUFFIX,claude.site,AI",
 "DOMAIN-SUFFIX,claudemcpclient.com,AI",
 "DOMAIN-SUFFIX,claudemcpcontent.com,AI",
 "DOMAIN-SUFFIX,claudeusercontent.com,AI",
 "DOMAIN-SUFFIX,codeium.com,AI",
 "DOMAIN-SUFFIX,codeiumdata.com,AI",
 "DOMAIN-SUFFIX,cognition.ai,AI",
 "DOMAIN-SUFFIX,cohere.ai,AI",
 "DOMAIN-SUFFIX,cohere.com,AI",
 "DOMAIN-SUFFIX,copilot.cloud.microsoft,AI",
 "DOMAIN-SUFFIX,copilot.com,AI",
 "DOMAIN-SUFFIX,copilot.github.com,AI",
 "DOMAIN-SUFFIX,copilot.microsoft.com,AI",
 "DOMAIN-SUFFIX,coze.com,AI",
 "DOMAIN-SUFFIX,crixet.com,AI",
 "DOMAIN-SUFFIX,cue.im,AI",
 "DOMAIN-SUFFIX,cursor-cdn.com,AI",
 "DOMAIN-SUFFIX,cursor.com,AI",
 "DOMAIN-SUFFIX,cursor.sh,AI",
 "DOMAIN-SUFFIX,cursorapi.com,AI",
 "DOMAIN-SUFFIX,cursorvm.com,AI",
 "DOMAIN-SUFFIX,deepl.com,AI",
 "DOMAIN-SUFFIX,deepmind.google,AI",
 "DOMAIN-SUFFIX,deepwiki.com,AI",
 "DOMAIN-SUFFIX,deepwiki.org,AI",
 "DOMAIN-SUFFIX,devin.ai,AI",
 "DOMAIN-SUFFIX,dify.ai,AI",
 "DOMAIN-SUFFIX,elevenlabs.com,AI",
 "DOMAIN-SUFFIX,elevenlabs.io,AI",
 "DOMAIN-SUFFIX,fireworks.ai,AI",
 "DOMAIN-SUFFIX,flow.google,AI",
 "DOMAIN-SUFFIX,flow.google.com,AI",
 "DOMAIN-SUFFIX,gamma.app,AI",
 "DOMAIN-SUFFIX,gemini.google,AI",
 "DOMAIN-SUFFIX,gemini.google.com,AI",
 "DOMAIN-SUFFIX,generativelanguage.googleapis.com,AI",
 "DOMAIN-SUFFIX,genspark.ai,AI",
 "DOMAIN-SUFFIX,githubcopilot.com,AI",
 "DOMAIN-SUFFIX,glean.com,AI",
 "DOMAIN-SUFFIX,grok.com,AI",
 "DOMAIN-SUFFIX,grokipedia.com,AI",
 "DOMAIN-SUFFIX,grokusercontent.com,AI",
 "DOMAIN-SUFFIX,groq.com,AI",
 "DOMAIN-SUFFIX,heygen.com,AI",
 "DOMAIN-SUFFIX,hf.co,AI",
 "DOMAIN-SUFFIX,hf.space,AI",
 "DOMAIN-SUFFIX,host.livekit.cloud,AI",
 "DOMAIN-SUFFIX,huggingface.co,AI",
 "DOMAIN-SUFFIX,ideogram.ai,AI",
 "DOMAIN-SUFFIX,inflection.ai,AI",
 "DOMAIN-SUFFIX,jasper.ai,AI",
 "DOMAIN-SUFFIX,jules.google,AI",
 "DOMAIN-SUFFIX,jules.google.com,AI",
 "DOMAIN-SUFFIX,julius.ai,AI",
 "DOMAIN-SUFFIX,kiro.dev,AI",
 "DOMAIN-SUFFIX,klingai.com,AI",
 "DOMAIN-SUFFIX,krea.ai,AI",
 "DOMAIN-SUFFIX,labs.google,AI",
 "DOMAIN-SUFFIX,lmsys.org,AI",
 "DOMAIN-SUFFIX,lovable.dev,AI",
 "DOMAIN-SUFFIX,lumalabs.ai,AI",
 "DOMAIN-SUFFIX,magic.dev,AI",
 "DOMAIN-SUFFIX,manus.ai,AI",
 "DOMAIN-SUFFIX,manus.im,AI",
 "DOMAIN-SUFFIX,manuscdn.com,AI",
 "DOMAIN-SUFFIX,meta.ai,AI",
 "DOMAIN-SUFFIX,metaaivm.com,AI",
 "DOMAIN-SUFFIX,midjourney.com,AI",
 "DOMAIN-SUFFIX,mistral.ai,AI",
 "DOMAIN-SUFFIX,monica.im,AI",
 "DOMAIN-SUFFIX,muse.ai,AI",
 "DOMAIN-SUFFIX,napkin.ai,AI",
 "DOMAIN-SUFFIX,notebooklm.google,AI",
 "DOMAIN-SUFFIX,notebooklm.google.com,AI",
 "DOMAIN-SUFFIX,oaistatic.com,AI",
 "DOMAIN-SUFFIX,oaistatsig.com,AI",
 "DOMAIN-SUFFIX,oaiusercontent.com,AI",
 "DOMAIN-SUFFIX,openai.com,AI",
 "DOMAIN-SUFFIX,openai.com.cdn.cloudflare.net,AI",
 "DOMAIN-SUFFIX,opencode.ai,AI",
 "DOMAIN-SUFFIX,openrouter.ai,AI",
 "DOMAIN-SUFFIX,perplexity.ai,AI",
 "DOMAIN-SUFFIX,perplexity.com,AI",
 "DOMAIN-SUFFIX,phind.com,AI",
 "DOMAIN-SUFFIX,pi.ai,AI",
 "DOMAIN-SUFFIX,pika.art,AI",
 "DOMAIN-SUFFIX,poe.com,AI",
 "DOMAIN-SUFFIX,poecdn.net,AI",
 "DOMAIN-SUFFIX,pplx.ai,AI",
 "DOMAIN-SUFFIX,qoder.com,AI",
 "DOMAIN-SUFFIX,recraft.ai,AI",
 "DOMAIN-SUFFIX,replicate.com,AI",
 "DOMAIN-SUFFIX,replit.com,AI",
 "DOMAIN-SUFFIX,replit.dev,AI",
 "DOMAIN-SUFFIX,runway.com,AI",
 "DOMAIN-SUFFIX,runwayml.com,AI",
 "DOMAIN-SUFFIX,sider.ai,AI",
 "DOMAIN-SUFFIX,sora.com,AI",
 "DOMAIN-SUFFIX,spacex.ai,AI",
 "DOMAIN-SUFFIX,stability.ai,AI",
 "DOMAIN-SUFFIX,suno.ai,AI",
 "DOMAIN-SUFFIX,suno.com,AI",
 "DOMAIN-SUFFIX,sydney.bing.com,AI",
 "DOMAIN-SUFFIX,synthesia.io,AI",
 "DOMAIN-SUFFIX,together.ai,AI",
 "DOMAIN-SUFFIX,trae.ai,AI",
 "DOMAIN-SUFFIX,turn.livekit.cloud,AI",
 "DOMAIN-SUFFIX,udio.com,AI",
 "DOMAIN-SUFFIX,v0.app,AI",
 "DOMAIN-SUFFIX,v0.dev,AI",
 "DOMAIN-SUFFIX,vercel.ai,AI",
 "DOMAIN-SUFFIX,windsurf.build,AI",
 "DOMAIN-SUFFIX,windsurf.com,AI",
 "DOMAIN-SUFFIX,wordtune.com,AI",
 "DOMAIN-SUFFIX,x.ai,AI",
 "DOMAIN-SUFFIX,you.com,AI",
 "DOMAIN-SUFFIX,deepseek.com,DIRECT",
 "DOMAIN-SUFFIX,doubao.com,DIRECT",
 "DOMAIN-SUFFIX,kimi.com,DIRECT",
 "DOMAIN-SUFFIX,moonshot.cn,DIRECT",
 "DOMAIN-SUFFIX,chatglm.cn,DIRECT",
 "DOMAIN-SUFFIX,zhipuai.cn,DIRECT",
 "DOMAIN-SUFFIX,bigmodel.cn,DIRECT",
 "RULE-SET,ai,AI",
 "DOMAIN-SUFFIX,airtable.com,办公协作",
 "DOMAIN-SUFFIX,airtableusercontent.com,办公协作",
 "DOMAIN-SUFFIX,asana.com,办公协作",
 "DOMAIN-SUFFIX,atlassian.com,办公协作",
 "DOMAIN-SUFFIX,atlassian.net,办公协作",
 "DOMAIN-SUFFIX,calendar.google.com,办公协作",
 "DOMAIN-SUFFIX,canva.com,办公协作",
 "DOMAIN-SUFFIX,docs.google.com,办公协作",
 "DOMAIN-SUFFIX,docs.googleusercontent.com,办公协作",
 "DOMAIN-SUFFIX,drive-data-export-eu.usercontent.google.com,办公协作",
 "DOMAIN-SUFFIX,drive-data-export.usercontent.google.com,办公协作",
 "DOMAIN-SUFFIX,drive.google.com,办公协作",
 "DOMAIN-SUFFIX,drive.usercontent.google.com,办公协作",
 "DOMAIN-SUFFIX,dropbox.com,办公协作",
 "DOMAIN-SUFFIX,dropboxapi.com,办公协作",
 "DOMAIN-SUFFIX,dropboxusercontent.com,办公协作",
 "DOMAIN-SUFFIX,figma.com,办公协作",
 "DOMAIN-SUFFIX,figmausercontent.com,办公协作",
 "DOMAIN-SUFFIX,googledrive.com,办公协作",
 "DOMAIN-SUFFIX,jira.com,办公协作",
 "DOMAIN-SUFFIX,linear.app,办公协作",
 "DOMAIN-SUFFIX,mail.google.com,办公协作",
 "DOMAIN-SUFFIX,miro.com,办公协作",
 "DOMAIN-SUFFIX,notion-static.com,办公协作",
 "DOMAIN-SUFFIX,notion.com,办公协作",
 "DOMAIN-SUFFIX,notion.site,办公协作",
 "DOMAIN-SUFFIX,notion.so,办公协作",
 "DOMAIN-SUFFIX,notionusercontent.com,办公协作",
 "DOMAIN-SUFFIX,script.google.com,办公协作",
 "DOMAIN-SUFFIX,sheets.google.com,办公协作",
 "DOMAIN-SUFFIX,sites.google.com,办公协作",
 "DOMAIN-SUFFIX,slack-core.com,办公协作",
 "DOMAIN-SUFFIX,slack-edge.com,办公协作",
 "DOMAIN-SUFFIX,slack-files.com,办公协作",
 "DOMAIN-SUFFIX,slack-imgs.com,办公协作",
 "DOMAIN-SUFFIX,slack-msgs.com,办公协作",
 "DOMAIN-SUFFIX,slack.com,办公协作",
 "DOMAIN-SUFFIX,slackb.com,办公协作",
 "DOMAIN-SUFFIX,slides.google.com,办公协作",
 "DOMAIN-SUFFIX,trello.com,办公协作",
 "DOMAIN,console.cloud.google.com,开发工具",
 "DOMAIN,dash.cloudflare.com,开发工具",
 "DOMAIN,developers.cloudflare.com,开发工具",
 "DOMAIN,docker-images-prod.6aa30f8b08e16409b46e0173d6de2f56.r2.cloudflarestorage.com,开发工具",
 "DOMAIN,docker-pinata-support.s3.amazonaws.com,开发工具",
 "DOMAIN,gitlab-assets.oss-cn-hongkong.aliyuncs.com,开发工具",
 "DOMAIN,management.azure.com,开发工具",
 "DOMAIN,portal.azure.com,开发工具",
 "DOMAIN,repo.maven.apache.org,开发工具",
 "DOMAIN-SUFFIX,brew.sh,开发工具",
 "DOMAIN-SUFFIX,console.aws.amazon.com,开发工具",
 "DOMAIN-SUFFIX,crates.io,开发工具",
 "DOMAIN-SUFFIX,dhi.io,开发工具",
 "DOMAIN-SUFFIX,docker.com,开发工具",
 "DOMAIN-SUFFIX,docker.io,开发工具",
 "DOMAIN-SUFFIX,fsdn.com,开发工具",
 "DOMAIN-SUFFIX,gcr.io,开发工具",
 "DOMAIN-SUFFIX,ghcr.io,开发工具",
 "DOMAIN-SUFFIX,github.com,开发工具",
 "DOMAIN-SUFFIX,githubassets.com,开发工具",
 "DOMAIN-SUFFIX,githubusercontent.com,开发工具",
 "DOMAIN-SUFFIX,gitlab.com,开发工具",
 "DOMAIN-SUFFIX,gitlab.io,开发工具",
 "DOMAIN-SUFFIX,gitlab.net,开发工具",
 "DOMAIN-SUFFIX,gradle.org,开发工具",
 "DOMAIN-SUFFIX,jetbrains.cloud,开发工具",
 "DOMAIN-SUFFIX,jetbrains.com,开发工具",
 "DOMAIN-SUFFIX,jetbrains.net,开发工具",
 "DOMAIN-SUFFIX,maven.org,开发工具",
 "DOMAIN-SUFFIX,netlify.com,开发工具",
 "DOMAIN-SUFFIX,npmjs.com,开发工具",
 "DOMAIN-SUFFIX,npmjs.org,开发工具",
 "DOMAIN-SUFFIX,pkg.dev,开发工具",
 "DOMAIN-SUFFIX,pypi.org,开发工具",
 "DOMAIN-SUFFIX,pythonhosted.org,开发工具",
 "DOMAIN-SUFFIX,quay.io,开发工具",
 "DOMAIN-SUFFIX,registry.k8s.io,开发工具",
 "DOMAIN-SUFFIX,rust-lang.org,开发工具",
 "DOMAIN-SUFFIX,rustup.rs,开发工具",
 "DOMAIN-SUFFIX,signin.aws.amazon.com,开发工具",
 "DOMAIN-SUFFIX,sourceforge.net,开发工具",
 "DOMAIN-SUFFIX,vercel.com,开发工具",
 "DOMAIN,meetings.googleapis.com,会议通话",
 "DOMAIN,hangouts.googleapis.com,会议通话",
 "DOMAIN-SUFFIX,wbx2.com,会议通话",
 "DOMAIN-SUFFIX,webex.com,会议通话",
 "DOMAIN-SUFFIX,zoom.com,会议通话",
 "DOMAIN-SUFFIX,zoom.us,会议通话",
 "DOMAIN-SUFFIX,zoomgov.com,会议通话",
 "DOMAIN-SUFFIX,meet.google.com,会议通话",
 "DOMAIN-SUFFIX,meet.turns.goog,会议通话",
 "DOMAIN-SUFFIX,workspace.turns.goog,会议通话",
 "DOMAIN,account.live.com,Microsoft 365",
 "DOMAIN,graph.microsoft.com,Microsoft 365",
 "DOMAIN,login.live.com,Microsoft 365",
 "DOMAIN,spoprod-a.akamaihd.net,Microsoft 365",
 "DOMAIN-SUFFIX,cloud.microsoft,Microsoft 365",
 "DOMAIN-SUFFIX,lync.com,Microsoft 365",
 "DOMAIN-SUFFIX,microsoftonline-p.com,Microsoft 365",
 "DOMAIN-SUFFIX,microsoftonline.com,Microsoft 365",
 "DOMAIN-SUFFIX,msauth.net,Microsoft 365",
 "DOMAIN-SUFFIX,msftauth.net,Microsoft 365",
 "DOMAIN-SUFFIX,office.com,Microsoft 365",
 "DOMAIN-SUFFIX,office.net,Microsoft 365",
 "DOMAIN-SUFFIX,office365.com,Microsoft 365",
 "DOMAIN-SUFFIX,officeapps.live.com,Microsoft 365",
 "DOMAIN-SUFFIX,onedrive.com,Microsoft 365",
 "DOMAIN-SUFFIX,onedrive.live.com,Microsoft 365",
 "DOMAIN-SUFFIX,outlook.com,Microsoft 365",
 "DOMAIN-SUFFIX,outlook.office.com,Microsoft 365",
 "DOMAIN-SUFFIX,sharepoint.com,Microsoft 365",
 "DOMAIN-SUFFIX,sharepointonline.com,Microsoft 365",
 "DOMAIN-SUFFIX,skype.com,Microsoft 365",
 "DOMAIN-SUFFIX,static.microsoft,Microsoft 365",
 "DOMAIN-SUFFIX,teams.cloud.microsoft,Microsoft 365",
 "DOMAIN-SUFFIX,teams.microsoft.com,Microsoft 365",
 "DOMAIN-SUFFIX,usercontent.microsoft,Microsoft 365",
 "IP-CIDR,52.112.0.0/14,Microsoft 365,no-resolve",
 "IP-CIDR,52.122.0.0/15,Microsoft 365,no-resolve",
 "IP-CIDR6,2603:1063::/38,Microsoft 365,no-resolve",
 "RULE-SET,work,办公协作",
 "RULE-SET,development,开发工具",
 "RULE-SET,meetings,会议通话",
 "RULE-SET,microsoft365,Microsoft 365",
 "RULE-SET,microsoft365-ip,Microsoft 365,no-resolve",
 "RULE-SET,bing,Google",
 "DOMAIN-SUFFIX,tv.apple.com,流媒体",
 "DOMAIN-SUFFIX,music.apple.com,流媒体",
 "RULE-SET,apple,DIRECT",
 "RULE-SET,github,开发工具",
 "DOMAIN-SUFFIX,login.microsoftonline.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,login.microsoft.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,login.live.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,microsoftonline.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,microsoftonline-p.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,msauth.net,Yue.to | 悦通",
 "DOMAIN-SUFFIX,msftauth.net,Yue.to | 悦通",
 "DOMAIN-SUFFIX,msidentity.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,account.live.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,graph.microsoft.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,onedrive.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,onedrive.live.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,1drv.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,1drv.ms,Yue.to | 悦通",
 "DOMAIN-SUFFIX,livefilestore.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,storage.live.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,sharepoint.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,sharepointonline.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,svc.ms,Yue.to | 悦通",
 "DOMAIN-SUFFIX,outlook.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,outlook.office.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,outlook.office365.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,outlookmobile.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,protection.outlook.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,teams.microsoft.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,teams.cloud.microsoft,Yue.to | 悦通",
 "DOMAIN-SUFFIX,teams.live.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,office.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,office.net,Yue.to | 悦通",
 "DOMAIN-SUFFIX,office365.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,officeapps.live.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,microsoft365.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,azure.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,azure.net,Yue.to | 悦通",
 "RULE-SET,youtube,YouTube",
 "RULE-SET,netflix,流媒体",
 "RULE-SET,disney,流媒体",
 "RULE-SET,spotify,流媒体",
 "RULE-SET,twitch,流媒体",
 "RULE-SET,bahamut,流媒体",
 "RULE-SET,primevideo,流媒体",
 "RULE-SET,hbo,流媒体",
 "DOMAIN-SUFFIX,bilibili.tv,流媒体",
 "DOMAIN-SUFFIX,crunchyroll.com,流媒体",
 "DOMAIN-SUFFIX,hulu.com,流媒体",
 "DOMAIN-SUFFIX,pandora.com,流媒体",
 "DOMAIN-SUFFIX,iq.com,流媒体",
 "DOMAIN-SUFFIX,wetv.vip,流媒体",
 "DOMAIN-SUFFIX,viu.com,流媒体",
 "RULE-SET,bilibili,DIRECT",
 "RULE-SET,chinamedia,DIRECT",
 "RULE-SET,tiktok,TikTok",
 "RULE-SET,globalmedia,流媒体",
 "RULE-SET,google,Google",
 "RULE-SET,telegram,Telegram",
 "RULE-SET,telegramips,Telegram,no-resolve",
 "RULE-SET,twitter,社交媒体",
 "RULE-SET,facebook,社交媒体",
 "RULE-SET,instagram,社交媒体",
 "RULE-SET,discord,社交媒体",
 "RULE-SET,whatsapp,社交媒体",
 "RULE-SET,line,社交媒体",
 "RULE-SET,reddit,社交媒体",
 "RULE-SET,linkedin,社交媒体",
 "DOMAIN-SUFFIX,threads.net,社交媒体",
 "DOMAIN-SUFFIX,bsky.app,社交媒体",
 "DOMAIN-SUFFIX,bsky.social,社交媒体",
 "DOMAIN-SUFFIX,misskey.io,社交媒体",
 "DOMAIN-SUFFIX,pixiv.net,社交媒体",
 "DOMAIN-SUFFIX,pximg.net,社交媒体",
 "DOMAIN-SUFFIX,snapchat.com,社交媒体",
 "DOMAIN-SUFFIX,sc-cdn.net,社交媒体",
 "RULE-SET,steam,游戏平台",
 "RULE-SET,epic,游戏平台",
 "RULE-SET,game,游戏平台",
 "DOMAIN-SUFFIX,zoom.us,Yue.to | 悦通",
 "DOMAIN-SUFFIX,zoom.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,zoomgov.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,slack.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,slack-edge.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,notion.so,Yue.to | 悦通",
 "DOMAIN-SUFFIX,notion-static.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,figma.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,atlassian.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,atlassian.net,Yue.to | 悦通",
 "DOMAIN-SUFFIX,jira.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,trello.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,salesforce.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,force.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,render.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,onrender.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,railway.app,Yue.to | 悦通",
 "DOMAIN-SUFFIX,fly.dev,Yue.to | 悦通",
 "DOMAIN-SUFFIX,fly.io,Yue.to | 悦通",
 "DOMAIN-SUFFIX,supabase.co,Yue.to | 悦通",
 "DOMAIN-SUFFIX,supabase.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,linear.app,Yue.to | 悦通",
 "DOMAIN-SUFFIX,coursera.org,Yue.to | 悦通",
 "DOMAIN-SUFFIX,udemy.com,Yue.to | 悦通",
 "DOMAIN-SUFFIX,khanacademy.org,Yue.to | 悦通",
 "DOMAIN-SUFFIX,arxiv.org,Yue.to | 悦通",
 "DOMAIN-SUFFIX,hath.network,兜底分流",
 "DOMAIN-SUFFIX,ehgt.org,兜底分流",
 "RULE-SET,amazon,兜底分流",
 "DOMAIN-SUFFIX,shopify.com,兜底分流",
 "DOMAIN-SUFFIX,myshopify.com,兜底分流",
 "DOMAIN-SUFFIX,paypal.com,兜底分流",
 "DOMAIN-SUFFIX,stripe.com,兜底分流",
 "RULE-SET,microsoft,Microsoft 365",
 "RULE-SET,proxy,兜底分流",
 "RULE-SET,china,DIRECT",
 "RULE-SET,chinaips,DIRECT",
 "DOMAIN-SUFFIX,vfsglobal.com,DIRECT",
 "DOMAIN-SUFFIX,vfsglobal.ca,DIRECT",
 "DOMAIN-SUFFIX,tlscontact.com,DIRECT",
 "DOMAIN-SUFFIX,usvisascheduling.com,DIRECT",
 "DOMAIN-SUFFIX,ustraveldocs.com,DIRECT",
 "DOMAIN-SUFFIX,usvisa-info.com,DIRECT",
 "DOMAIN-SUFFIX,blscn.cn,DIRECT",
 "DOMAIN-SUFFIX,blsspainvisa.com,DIRECT",
 "DOMAIN-SUFFIX,blsinternational.com,DIRECT",
 "DOMAIN-SUFFIX,ceac.state.gov,DIRECT",
 "DOMAIN-SUFFIX,esta.cbp.dhs.gov,DIRECT",
 "DOMAIN-SUFFIX,evus.gov,DIRECT",
 "DOMAIN-SUFFIX,portal-portail.apps.cic.gc.ca,DIRECT",
 "DOMAIN-SUFFIX,ircc-services.canada.ca,DIRECT",
 "DOMAIN-SUFFIX,ircc.canada.ca,DIRECT",
 "DOMAIN-SUFFIX,eta.onlineservices-servicesenligne.apps.cic.gc.ca,DIRECT",
 "DOMAIN-SUFFIX,visa-immigration.service.gov.uk,DIRECT",
 "DOMAIN-SUFFIX,apply-to-visit-or-stay-in-the-uk.homeoffice.gov.uk,DIRECT",
 "DOMAIN-SUFFIX,apply-for-an-eta.homeoffice.gov.uk,DIRECT",
 "DOMAIN-SUFFIX,visas.inis.gov.ie,DIRECT",
 "DOMAIN-SUFFIX,portal.irishimmigration.ie,DIRECT",
 "DOMAIN-SUFFIX,france-visas.gouv.fr,DIRECT",
 "DOMAIN-SUFFIX,digital.diplo.de,DIRECT",
 "DOMAIN-SUFFIX,service2.diplo.de,DIRECT",
 "DOMAIN-SUFFIX,videx.diplo.de,DIRECT",
 "DOMAIN-SUFFIX,appointment.bmeia.gv.at,DIRECT",
 "DOMAIN-SUFFIX,swiss-visa.ch,DIRECT",
 "DOMAIN-SUFFIX,e-applicationvisa.esteri.it,DIRECT",
 "DOMAIN-SUFFIX,visaonweb.diplomatie.be,DIRECT",
 "DOMAIN-SUFFIX,consular.mfaservices.nl,DIRECT",
 "DOMAIN-SUFFIX,ind.nl,DIRECT",
 "DOMAIN-SUFFIX,prenotami.esteri.it,DIRECT",
 "DOMAIN-SUFFIX,pedidodevistos.mne.pt,DIRECT",
 "DOMAIN-SUFFIX,aima.gov.pt,DIRECT",
 "DOMAIN-SUFFIX,applyvisa.um.dk,DIRECT",
 "DOMAIN-SUFFIX,newtodenmark.dk,DIRECT",
 "DOMAIN-SUFFIX,udi.no,DIRECT",
 "DOMAIN-SUFFIX,migrationsverket.se,DIRECT",
 "DOMAIN-SUFFIX,enterfinland.fi,DIRECT",
 "DOMAIN-SUFFIX,immi.gov.au,DIRECT",
 "DOMAIN-SUFFIX,immi.homeaffairs.gov.au,DIRECT",
 "DOMAIN-SUFFIX,immigration.govt.nz,DIRECT",
 "DOMAIN-SUFFIX,evisa.mofa.go.jp,DIRECT",
 "DOMAIN-SUFFIX,visa.go.kr,DIRECT",
 "DOMAIN-SUFFIX,k-eta.go.kr,DIRECT",
 "DOMAIN-SUFFIX,ica.gov.sg,DIRECT",
 "DOMAIN-SUFFIX,travel-europe.europa.eu,DIRECT",
 "DOMAIN-SUFFIX,travel.state.gov,DIRECT",
 "MATCH,兜底分流"
];

/*
 * 国内直连优先名单（置顶，先于悦通全部规则）
 * 悦通把 qoder.com 之类的国产 AI 域名划进了 AI 组，从国内访问反而绕美国；
 * 这里放行一批明确属于国内的 AI / 云服务域名。
 * 以后遇到同类误判，往这个数组里加一行域名后缀即可（不要带 http、不要带路径）。
 */
const DIRECT_FIRST = [
  'qoder.com',
  'qoder.cn',
  'coze.cn',
  'trae.cn',
  'tongyi.aliyun.com',
  'dashscope.aliyuncs.com',
  'bailian.console.aliyun.com',
  'ark.cn-beijing.volces.com',
  'hunyuan.tencent.com',
  'yuanbao.tencent.com',
  'jimeng.jianying.com',
];

/*
 * 是否屏蔽海外 QUIC（UDP 443）
 * 默认关闭：Mihomo 对 UDP 的 REJECT 是静默丢包，容易让 Google Play / TG 等下载卡在“等待中”；
 * 如果你的机场节点不支持 UDP 且看 YouTube 明显卡顿，再改为 true。
 */
const BLOCK_QUIC = false;
const QUIC_BLOCK_RULES = [
  "AND,((NETWORK,UDP),(DST-PORT,443),(OR,((DOMAIN-SUFFIX,tv.apple.com),(DOMAIN-SUFFIX,music.apple.com),(RULE-SET,bing),(RULE-SET,github)))),REJECT",
  "AND,((NETWORK,UDP),(DST-PORT,443),(NOT,((OR,((RULE-SET,lan),(RULE-SET,lanips,no-resolve),(RULE-SET,apple),(RULE-SET,microsoft),(RULE-SET,bilibili),(RULE-SET,chinamedia),(RULE-SET,china),(RULE-SET,chinaips,no-resolve),(RULE-SET,telegram),(RULE-SET,telegramips,no-resolve),(DOMAIN,sso.yuetoto.com),(DOMAIN-SUFFIX,yuetong.app),(DOMAIN-SUFFIX,xn--jdu596h.com),(DOMAIN-SUFFIX,deepseek.com),(DOMAIN-SUFFIX,doubao.com),(DOMAIN-SUFFIX,kimi.com),(DOMAIN-SUFFIX,moonshot.cn),(DOMAIN-SUFFIX,chatglm.cn),(DOMAIN-SUFFIX,zhipuai.cn),(DOMAIN-SUFFIX,bigmodel.cn)))))),REJECT",
];

// 强制 Google Play 商店与 APK 下载 CDN 走 Google 代理组，避免被 cn.mrs 误判直连
const GOOGLE_PLAY_RULES = [
  'DOMAIN-SUFFIX,xn--ngstr-lra8j.com,Google',
  'DOMAIN,services.googleapis.cn,Google',
  'DOMAIN-SUFFIX,googleapis.cn,Google',
  'DOMAIN-SUFFIX,gstatic.cn,Google',
  'DOMAIN-SUFFIX,gvt1.com,Google',
  'DOMAIN-SUFFIX,gvt2.com,Google',
  'DOMAIN-SUFFIX,gvt3.com,Google',
  'DOMAIN,dl.google.com,Google',
  'DOMAIN,dl-ssl.google.com,Google',
  'DOMAIN-SUFFIX,play.google.com,Google',
  'DOMAIN-SUFFIX,play.googleapis.com,Google',
  'DOMAIN-SUFFIX,play-fe.googleapis.com,Google',
  'DOMAIN-SUFFIX,play-lh.googleusercontent.com,Google',
  'DOMAIN-SUFFIX,android.clients.google.com,Google',
];

// 内置 Telegram 核心域名与官方全部 DC IPv4/IPv6 CIDR（均带 no-resolve）
const TELEGRAM_RULES = [
  'DOMAIN-SUFFIX,t.me,Telegram',
  'DOMAIN-SUFFIX,tdesktop.com,Telegram',
  'DOMAIN-SUFFIX,telegra.ph,Telegram',
  'DOMAIN-SUFFIX,telegram.me,Telegram',
  'DOMAIN-SUFFIX,telegram.org,Telegram',
  'DOMAIN-SUFFIX,telegram.space,Telegram',
  'DOMAIN-SUFFIX,telesco.pe,Telegram',
  'DOMAIN-SUFFIX,cdn-telegram.org,Telegram',
  'DOMAIN-SUFFIX,comments.app,Telegram',
  'DOMAIN-SUFFIX,contest.com,Telegram',
  'DOMAIN-SUFFIX,fragment.com,Telegram',
  'DOMAIN-SUFFIX,graph.org,Telegram',
  'DOMAIN-SUFFIX,quiz.directory,Telegram',
  'DOMAIN-SUFFIX,stel.com,Telegram',
  'DOMAIN-SUFFIX,tx.me,Telegram',
  'DOMAIN-SUFFIX,updates.tdesktop.com,Telegram',
  'DOMAIN-SUFFIX,web.telegram.org,Telegram',
  'IP-CIDR,91.105.192.0/23,Telegram,no-resolve',
  'IP-CIDR,91.108.4.0/22,Telegram,no-resolve',
  'IP-CIDR,91.108.8.0/22,Telegram,no-resolve',
  'IP-CIDR,91.108.12.0/22,Telegram,no-resolve',
  'IP-CIDR,91.108.16.0/22,Telegram,no-resolve',
  'IP-CIDR,91.108.20.0/22,Telegram,no-resolve',
  'IP-CIDR,91.108.56.0/22,Telegram,no-resolve',
  'IP-CIDR,95.161.64.0/20,Telegram,no-resolve',
  'IP-CIDR,149.154.160.0/20,Telegram,no-resolve',
  'IP-CIDR,185.76.151.0/24,Telegram,no-resolve',
  'IP-CIDR6,2001:67c:4e8::/48,Telegram,no-resolve',
  'IP-CIDR6,2001:b28:f23c::/48,Telegram,no-resolve',
  'IP-CIDR6,2001:b28:f23d::/48,Telegram,no-resolve',
  'IP-CIDR6,2001:b28:f23f::/48,Telegram,no-resolve',
  'IP-CIDR6,2a0a:f280::/32,Telegram,no-resolve',
];

// Windows 网络连通性探测与系统更新大流量 CDN 保持直连（不耗代理流量、防止系统托盘误报无网）
const MICROSOFT_DIRECT_RULES = [
  'DOMAIN-SUFFIX,msftconnecttest.com,DIRECT',
  'DOMAIN-SUFFIX,msftncsi.com,DIRECT',
  'DOMAIN-SUFFIX,windowsupdate.com,DIRECT',
  'DOMAIN-SUFFIX,delivery.mp.microsoft.com,DIRECT',
  'DOMAIN-SUFFIX,update.microsoft.com,DIRECT',
];

// 微软账户登录 / OneDrive / Office / Edge 扩展商店 / VS Code 市场 走 Microsoft 365 策略组
const MICROSOFT_PROXY_RULES = [
  'DOMAIN-SUFFIX,account.microsoft.com,Microsoft 365',
  'DOMAIN-SUFFIX,login.microsoft.com,Microsoft 365',
  'DOMAIN-SUFFIX,login.microsoftonline.com,Microsoft 365',
  'DOMAIN-SUFFIX,login.live.com,Microsoft 365',
  'DOMAIN-SUFFIX,account.live.com,Microsoft 365',
  'DOMAIN-SUFFIX,live.com,Microsoft 365',
  'DOMAIN-SUFFIX,sfx.ms,Microsoft 365',
  'DOMAIN-SUFFIX,msidentity.com,Microsoft 365',
  'DOMAIN-SUFFIX,1drv.com,Microsoft 365',
  'DOMAIN-SUFFIX,1drv.ms,Microsoft 365',
  'DOMAIN-SUFFIX,livefilestore.com,Microsoft 365',
  'DOMAIN-SUFFIX,storage.live.com,Microsoft 365',
  'DOMAIN-SUFFIX,microsoft365.com,Microsoft 365',
  'DOMAIN-SUFFIX,microsoftedge.microsoft.com,Microsoft 365',
  'DOMAIN-SUFFIX,visualstudio.com,Microsoft 365',
  'DOMAIN-SUFFIX,vsassets.io,Microsoft 365',
  'DOMAIN-SUFFIX,aka.ms,Microsoft 365',
];

// 自动加固 direct-nameserver / default-nameserver / proxy-server-nameserver，防止 TUN 下 system DNS 回环导致 couldn't find ip
const ENSURE_SAFE_DNS = true;

const CHAIN_NODE_RE = /⇠\s*链式$/;
const CHAIN_AI_GROUP = '🤖 AI 固定出口';
const CHAIN_AUTO_GROUP = '♻️ 日本家宽-自动切换';

function ensureSafeDns(cfg, hasChainGroups) {
  const CN_PLAIN_DNS = ['223.5.5.5', '119.29.29.29'];
  const CN_MIXED_DNS = ['223.5.5.5', '119.29.29.29', 'https://dns.alidns.com/dns-query', 'https://doh.pub/dns-query'];
  const BLOCKED_OR_FOREIGN_DNS_RE = /1\.1\.1\.1|8\.8\.8\.8|8\.8\.4\.4|9\.9\.9\.9|dns\.google|cloudflare-dns\.com|quad9\.net/i;
  const BASE_FAKE_IP_FILTER = [
    '*.lan',
    '*.local',
    '+.msftconnecttest.com',
    '+.msftncsi.com',
    'localhost.ptlogin2.qq.com',
    'time.*.com',
    'ntp.*.com',
  ];

  const unique = (arr) => arr.filter((v, i) => arr.indexOf(v) === i);
  const cleanDirectList = (list, dropForeign) => {
    if (!Array.isArray(list)) return [];
    return list.filter((s) => {
      const t = String(s || '').trim();
      if (!t || /^system$/i.test(t)) return false;
      if (dropForeign && BLOCKED_OR_FOREIGN_DNS_RE.test(t)) return false;
      return true;
    });
  };

  const existing = (cfg.dns && typeof cfg.dns === 'object') ? cfg.dns : {};
  const policy = Object.assign({}, existing['nameserver-policy'] || {});
  if (hasChainGroups && cfg['rule-providers'] && cfg['rule-providers'].ai && !policy['rule-set:ai']) {
    policy['rule-set:ai'] = [
      'https://1.1.1.1/dns-query#' + CHAIN_AI_GROUP,
      'https://8.8.8.8/dns-query#' + CHAIN_AI_GROUP,
    ];
  }

  const dns = Object.assign({
    enable: true,
    ipv6: false,
    'enhanced-mode': 'fake-ip',
    'fake-ip-range': '198.18.0.1/16',
    'default-nameserver': CN_PLAIN_DNS.slice(),
    'proxy-server-nameserver': CN_PLAIN_DNS.slice(),
    'direct-nameserver': CN_MIXED_DNS.slice(),
    nameserver: CN_MIXED_DNS.slice(),
  }, existing, {
    'nameserver-policy': policy,
  });

  const cleanDefault = cleanDirectList(dns['default-nameserver'], false);
  dns['default-nameserver'] = cleanDefault.length ? cleanDefault : CN_PLAIN_DNS.slice();

  const cleanProxyServer = cleanDirectList(dns['proxy-server-nameserver'], false);
  dns['proxy-server-nameserver'] = cleanProxyServer.length ? cleanProxyServer : CN_PLAIN_DNS.slice();

  const cleanDirect = cleanDirectList(dns['direct-nameserver'], true);
  dns['direct-nameserver'] = cleanDirect.length ? cleanDirect : CN_MIXED_DNS.slice();

  const cleanNameserver = cleanDirectList(dns.nameserver, true);
  dns.nameserver = cleanNameserver.length ? cleanNameserver : CN_MIXED_DNS.slice();

  if (dns['enhanced-mode'] === 'fake-ip') {
    const oldFilter = Array.isArray(dns['fake-ip-filter']) ? dns['fake-ip-filter'] : [];
    dns['fake-ip-filter'] = unique(oldFilter.concat(BASE_FAKE_IP_FILTER));
  }

  cfg.dns = dns;
}

function applyYueOverride(config) {
  'use strict';

  const cfg = config || {};
  const URL = 'http://www.gstatic.com/generate_204';
  const BUILTIN = new Set(['DIRECT', 'REJECT', 'REJECT-DROP', 'PASS', 'COMPATIBLE', 'GLOBAL']);
  const PSEUDO = /剩余流量|已用流量|套餐到期|到期时间|官网|最新网址|公告|维护中|续费|重置流量|距离下次重置|Traffic|Expire|ExpireDate/i;

  const proxies = Array.isArray(cfg.proxies) ? cfg.proxies : [];
  const allNames = proxies.map((p) => p && p.name).filter(Boolean);
  const allSet = new Set(allNames);
  const isChainNode = (n) => CHAIN_NODE_RE.test(String(n || ''));
  const nodes = allNames.filter((n) => !PSEUDO.test(n) && !isChainNode(n));
  const nodeSet = new Set(nodes);
  if (!nodes.length) return cfg;

  const unique = (arr) => arr.filter((v, i) => arr.indexOf(v) === i);
  const lower = (s) => String((s && s.type) || '').toLowerCase();
  const escapeRe = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  // ---------- 1. 地区识别（顺序有意义：先匹配先得） ----------
  const REGION_DEFS = [
    { name: '🇭🇰香港', re: /香港|hong\s*kong|\bHK\b|🇭🇰/i },
    { name: '🇯🇵日本', re: /日本|japan|\bJP\b|kjp|tokyo|osaka|东京|大阪|🇯🇵/i },
    { name: '🇸🇬新加坡', re: /新加坡|singapore|\bSG\b|狮城|🇸🇬/i },
    { name: '🇺🇸美国', re: /美国|united\s*states|\bUS\b|洛杉矶|圣何塞|西雅图|芝加哥|🇺🇸|🇺🇲/i },
    { name: '🇬🇧英国', re: /英国|britain|\bUK\b|伦敦|🇬🇧/i },
    { name: '🇨🇳台湾', re: /台湾|台灣|taiwan|\bTW\b|台北|🇹🇼/i },
    { name: '🇰🇷韩国', re: /韩国|korea|\bKR\b|首尔|🇰🇷/i },
    { name: '🇩🇪德国', re: /德国|german|\bDE\b|法兰克福|🇩🇪/i },
    { name: '🇳🇱荷兰', re: /荷兰|\bNL\b|阿姆斯特丹|🇳🇱/i },
  ];

  let origin = Array.isArray(cfg['proxy-groups']) ? cfg['proxy-groups'] : [];
  const hasChainGroups = origin.some((g) => g && (g.name === CHAIN_AI_GROUP || g.name === CHAIN_AUTO_GROUP));
  const origRules = Array.isArray(cfg.rules) ? cfg.rules : [];

  // 原有组先清洗：去掉不存在的引用，url-test/fallback 里剔掉伪节点与链式节点（避免 dialer-proxy 成环）
  const isGroupName = (n) => origin.some((g) => g && g.name === n);
  origin = origin.map((g) => {
    const t = lower(g);
    const keep = (g.proxies || []).filter((p) => allSet.has(p) || isGroupName(p));
    if (g.name === CHAIN_AI_GROUP || g.name === CHAIN_AUTO_GROUP) {
      g.proxies = unique(keep);
    } else if (t === 'url-test' || t === 'fallback' || t === 'load-balance') {
      g.proxies = unique(keep.filter((p) => nodeSet.has(p)));
    } else {
      g.proxies = unique(keep);
    }
    if (!g.proxies.length) g.proxies = ['DIRECT'];
    return g;
  });

  // ---------- 2. 地区组 ----------
  const newGroups = [];
  const regionNames = [];
  const regionMap = {};

  for (const def of REGION_DEFS) {
    const members = nodes.filter((n) => def.re.test(n));
    if (!members.length) continue;
    const reuse = origin.find(
      (g) => g && g.name !== CHAIN_AUTO_GROUP && g.name !== CHAIN_AI_GROUP &&
        /url-test|fallback/i.test(g.type || '') && def.re.test(g.name)
    );
    if (reuse) {
      reuse.proxies = members;
      reuse.url = URL;
      reuse.interval = 600;
      reuse.lazy = true;
      if (lower(reuse) === 'url-test') reuse.tolerance = 150;
      regionMap[def.name] = reuse.name;
    } else {
      newGroups.push({ name: def.name, type: 'url-test', url: URL, interval: 600, tolerance: 150, lazy: true, proxies: members });
      regionMap[def.name] = def.name;
    }
    regionNames.push(def.name);
  }

  // ---------- 3. 自动选择 & 手动单节点 ----------
  let autoName = origin.find(
    (g) => g && g.name !== CHAIN_AUTO_GROUP && /自动选择|自动切换/i.test(g.name) && /url-test/i.test(g.type || '')
  );
  if (!autoName) {
    autoName = { name: '⚡自动选择', type: 'url-test', url: URL, interval: 600, tolerance: 150, lazy: true, proxies: nodes.slice() };
    newGroups.push(autoName);
  } else {
    autoName.proxies = nodes.slice();
    autoName.url = URL;
    autoName.interval = 600;
    autoName.tolerance = 150;
    autoName.lazy = true;
  }

  const manualGroup = { name: '👆手动选择', type: 'select', proxies: nodes.slice() };
  newGroups.push(manualGroup);

  // ---------- 4. 悦通策略组（无地区关键词的自建单节点订阅也能正常建组） ----------
  const POLICY = ['AI', 'YouTube', '流媒体', 'TikTok', 'Telegram', '社交媒体', 'Google',
    '开发工具', 'Microsoft 365', '游戏平台', '兜底分流'];

  // 每个组优先用哪些地区（yue.to 原版语义：AI 美国优先、TikTok 日本优先、其余港台优先）
  const PREF = {
    'AI': ['🇺🇸美国', '🇯🇵日本', '🇸🇬新加坡', '🇬🇧英国', '🇨🇳台湾', '🇭🇰香港'],
    'TikTok': ['🇯🇵日本', '🇭🇰香港', '🇸🇬新加坡', '🇺🇸美国'],
    'Telegram': ['🇭🇰香港', '🇸🇬新加坡', '🇯🇵日本', '🇨🇳台湾', '🇺🇸美国'],
    'Microsoft 365': ['🇭🇰香港', '🇯🇵日本', '🇸🇬新加坡', '🇨🇳台湾', '🇺🇸美国', 'DIRECT'],
  };
  const DEFAULT_PREF = ['🇭🇰香港', '🇨🇳台湾', '🇯🇵日本', '🇸🇬新加坡', '🇺🇸美国', '🇬🇧英国', '🇰🇷韩国', '🇩🇪德国', '🇳🇱荷兰'];

  const policyNames = [];
  for (const name of POLICY) {
    const pref = PREF[name] || DEFAULT_PREF;
    const picks = [];
    for (const key of pref) {
      if (key === 'DIRECT') { picks.push('DIRECT'); continue; }
      const g = regionMap[key];
      if (g && picks.indexOf(g) < 0) picks.push(g);
    }

    let groupProxies;
    if (picks.length) {
      const head = [picks[0]];                                   // 第一个 = 默认选中项
      const tail = picks.slice(1).filter((p) => p !== 'DIRECT');  // 其余地区（DIRECT 不抢占默认首位）
      const hasDirectTail = picks.indexOf('DIRECT') > 0;
      groupProxies = unique(head.concat([autoName.name, manualGroup.name]).concat(tail).concat(hasDirectTail ? ['DIRECT'] : []));
    } else if (name === 'Microsoft 365') {
      groupProxies = unique([autoName.name, manualGroup.name, 'DIRECT']);
    } else {
      groupProxies = unique([autoName.name, manualGroup.name]);
    }

    // 若已先执行过链式家宽覆写，在「AI」组首位保留「🤖 AI 固定出口」
    if (name === 'AI' && hasChainGroups && origin.some((g) => g && g.name === CHAIN_AI_GROUP)) {
      groupProxies = unique([CHAIN_AI_GROUP].concat(groupProxies));
    }

    newGroups.push({
      name,
      type: 'select',
      proxies: groupProxies,
    });
    policyNames.push(name);
  }

  // ---------- 5. 主入口与规则重组 ----------
  const regionValues = regionNames.map((n) => regionMap[n]);
  const newGroupNames = new Set(policyNames.concat([autoName.name, manualGroup.name]).concat(regionValues));
  if (hasChainGroups) {
    newGroupNames.add(CHAIN_AI_GROUP);
    newGroupNames.add(CHAIN_AUTO_GROUP);
  }

  const remap = (rule) => {
    if (/^(AND|OR|NOT|SUB-RULE)\s*,/i.test(rule)) return rule;   // 逻辑规则目标都是 REJECT/DIRECT
    const parts = String(rule).split(',');
    let i = parts.length - 1;
    if (parts[i] && parts[i].trim().toLowerCase() === 'no-resolve') i -= 1;
    if (i <= 0) return rule;
    const t = parts[i].trim();
    if (!t || newGroupNames.has(t) || BUILTIN.has(t.toUpperCase())) return rule;
    parts[i] = autoName.name;                                   // 未保留的策略组统一转到自动选择
    return parts.join(',');
  };

  // 若先执行过链式家宽覆写，保留其注入的「🤖 AI 固定出口」置顶规则
  const chainTargetRe = new RegExp(',\\s*' + escapeRe(CHAIN_AI_GROUP) + '\\s*$');
  const preservedChainRules = hasChainGroups
    ? origRules.filter((r) => typeof r === 'string' && chainTargetRe.test(r.trim()))
    : [];

  // 规则顺序：国内明确直连名单 → 微软探测/更新直连 → 已存在的链式 AI 规则 → Google Play / Telegram / 微软账户保底 →（可选）QUIC 拦截 → 悦通完整规则（含末尾 china/chinaips）
  const directFirstRules = DIRECT_FIRST.map((d) => 'DOMAIN-SUFFIX,' + d + ',DIRECT').concat(MICROSOFT_DIRECT_RULES);
  const priorityProxyRules = GOOGLE_PLAY_RULES.concat(TELEGRAM_RULES).concat(MICROSOFT_PROXY_RULES).map(remap);
  const quicRules = BLOCK_QUIC ? QUIC_BLOCK_RULES : [];
  const outRules = directFirstRules
    .concat(preservedChainRules)
    .concat(priorityProxyRules)
    .concat(quicRules)
    .concat(YUE_RULES.map(remap));
  if (!outRules.length || !/^MATCH\s*,/i.test(outRules[outRules.length - 1])) {
    outRules.push('MATCH,' + autoName.name);
  }
  cfg.rules = outRules;

  // ---------- 6. 组装组列表：剔除未被引用的旧死组，保留链式组 ----------
  const referenced = new Set();
  for (const r of outRules) {
    const s = String(r).trim();
    if (/^(AND|OR|NOT|SUB-RULE)\s*,/i.test(s)) continue;
    const parts = s.split(',');
    let i = parts.length - 1;
    if (parts[i] && parts[i].trim().toLowerCase() === 'no-resolve') i -= 1;
    if (i > 0) referenced.add(parts[i].trim());
  }
  const keepAlways = new Set([autoName.name, manualGroup.name].concat(regionValues).concat(policyNames));
  if (hasChainGroups) {
    keepAlways.add(CHAIN_AI_GROUP);
    keepAlways.add(CHAIN_AUTO_GROUP);
  }
  const seenNames = new Set(newGroups.map((g) => g.name));
  const keptOrigin = origin.filter((g) => {
    if (!g || !g.name || seenNames.has(g.name)) return false;
    if (!keepAlways.has(g.name) && !referenced.has(g.name)) return false;
    seenNames.add(g.name);
    return true;
  });
  const groups = newGroups.concat(keptOrigin);

  // 引用自检：只允许指向真实节点 / 保留的组 / 内置策略，空了就 DIRECT
  const groupNameSet = new Set(groups.map((g) => g.name));
  for (const g of groups) {
    const t = lower(g);
    const allowed = new Set();
    nodeSet.forEach((n) => allowed.add(n));
    groupNameSet.forEach((n) => allowed.add(n));
    BUILTIN.forEach((n) => allowed.add(n));
    if (t !== 'url-test' && t !== 'fallback' && t !== 'load-balance') {
      allSet.forEach((n) => allowed.add(n));   // select 组允许挂伪节点与链式节点
    }
    const filtered = unique((g.proxies || []).filter((p) => allowed.has(p)));
    if (g.name === CHAIN_AUTO_GROUP || g.name === CHAIN_AI_GROUP) {
      g.proxies = filtered;
    } else if (t === 'url-test' || t === 'fallback' || t === 'load-balance') {
      g.proxies = filtered.filter((p) => nodeSet.has(p));
    } else {
      g.proxies = filtered;
    }
    if (!g.proxies.length) g.proxies = ['DIRECT'];
  }

  // ---------- 6.5 若存在链式家宽节点，修正其 dialer-proxy 指向，防止旧组被清理后悬空 ----------
  const preferredDialer = regionMap['🇯🇵日本'] || autoName.name;
  for (const p of proxies) {
    if (!p || !isChainNode(p.name)) continue;
    const dp = p['dialer-proxy'];
    if (!dp) continue;
    const valid = groupNameSet.has(dp) || nodeSet.has(dp) || BUILTIN.has(String(dp).toUpperCase());
    if (!valid || dp === '🇯🇵日本-前置') {
      p['dialer-proxy'] = preferredDialer;
    }
  }

  cfg['proxy-groups'] = groups;

  // ---------- 7. rule-providers ----------
  const oldProviders = cfg['rule-providers'] || {};
  cfg['rule-providers'] = Object.assign({}, oldProviders, YUE_PROVIDERS);

  // ---------- 8. DNS 安全兜底（防止 direct-nameserver 缺省为 system 导致直连域名 couldn't find ip） ----------
  if (ENSURE_SAFE_DNS) {
    ensureSafeDns(cfg, hasChainGroups);
  }

  return cfg;
}

function main(config) {
  return applyYueOverride(config || {});
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { main };
}
