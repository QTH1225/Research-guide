---
lesson: research-network
---

# 科研网络与校内外访问

<div class="goal">

搞懂校园网内外访问路径、校外免 VPN 下载论文的方法、本地与服务器端口监听安全红线，以及终端网络排障与多工具代理配置。

</div>

## 1. 校内与校外访问路径一览

很多新手进组后最常遇到两个网络困惑：放假回家后下载不了图书馆数据库论文，或者离开实验室 Wi-Fi 就连不上组里内网服务器。先理清校外访问校内资源的两条正规通道：

```mermaid
flowchart TD
  subgraph A["第一步 · 校外接入校内权限"]
    direction LR
    OFF["校外 / 家庭网络"] --> VPN["校园 VPN / WebVPN<br/>接入校内网段"]
    OFF --> CARSI["CARSI 机构认证<br/>免 VPN 下数据库论文"]
  end
  subgraph B["第二步 · 访问校内算力与服务"]
    direction LR
    SSH["SSH 跳板 / 端口转发<br/>安全连实验室 GPU"] --> SVC["本机 127.0.0.1<br/>Jupyter / TensorBoard"]
  end
  A --> B
```

## 2. 校外下载论文的三种正规途径

不要一到校外就到处找来路不明的第三方镜像或付费代下账号，先用好高校已经购买的正规入口：

| 途径 | 适用场景 | 优点与注意事项 |
| --- | --- | --- |
| **CARSI 联邦认证** | 校外直接访问 CNKI、Web of Science、IEEE Xplore、ScienceDirect、Springer Nature 等主流库 | **最推荐**。无需安装 VPN 客户端，在数据库登录页选「机构登录 / Institutional Login → CERNET / CARSI」，搜索所在学校并用校园统一身份账号登录即可 |
| **WebVPN** | 临时在浏览器里查图书馆资源、教务/科研系统或内网网页 | 免装客户端，打开学校 WebVPN 网页即可访问；但通常**不能转发 SSH 流量**，也不适合大文件批量下载 |
| **校园客户端 VPN** | 校外通过 SSH 连接实验室校内服务器、访问仅限内网的 GitLab / NAS | 接入后整机获得校内 IP；用完建议断开，避免占用校园出口带宽或影响日常网络访问 |

::: tip 图书馆找不到全文怎么办？
遇到学校未订购的冷门期刊或会议论文，除了先查 [arXiv](https://arxiv.org/) 预印本、作者个人主页与 [Unpaywall](https://unpaywall.org/) 合法开放获取版本，还可以提交校图书馆的**文献传递 / 馆际互借**申请，通常 1–2 个工作日内免费发到校园邮箱。
:::

## 3. IP、端口与科研服务安全红线

在自己电脑或实验室服务器上启动 Jupyter、TensorBoard、Gradio 或数据库服务时，必须分清监听地址（Bind Address）的含义：

| 地址写法 | 含义 | 可访问范围 | 安全建议 |
| --- | --- | --- | --- |
| `127.0.0.1` / `localhost` | 本机回环地址 | **仅本机可见** | **默认首选**，远程访问统一走 [SSH 端口转发](/guide/ssh) |
| `10.x` / `172.16–31.x` / `192.168.x` | 私有局域网 IP | 同局域网 / 校园内网设备 | 仅在受控内网且开启强口令认证时使用 |
| `0.0.0.0` | 监听本机全部网卡 | 同网段甚至公网（视防火墙策略） | **极度危险**，切忌无密码直接暴露交互服务 |

::: warning 真实高频安全事故
在拥有公网或校园网直连 IP 的 GPU 服务器上执行 `jupyter lab --ip=0.0.0.0 --NotebookApp.token=''`，往往几小时内就会被自动化扫描器发现，轻则显卡被偷偷拉去挖矿、服务器被封禁，重则实验数据与 SSH 密钥泄露。
:::

安全启动服务的正确姿势是：**服务只绑定 `127.0.0.1`**，然后在本地用 SSH 隧道把远端端口映射回自己电脑的浏览器：

```bash
# 1. 服务器端：只监听本机回环地址，绝不暴露给外部网卡
jupyter lab --no-browser --ip=127.0.0.1 --port=8888

# 2. 本地电脑端：建立加密隧道（详见第 13 节 SSH 密钥与远程服务器）
ssh -N -L 8888:127.0.0.1:8888 gpu-node
# 3. 本地浏览器直接打开 http://127.0.0.1:8888
```

## 4. 网络排障四板斧

遇到“网页打不开”“SSH 连不上”或“下载卡死”时，不要盲目重启电脑，按 **DNS 解析 → 网络连通 → 端口可达 → HTTP/TLS 握手** 四步自底向上定位：

::: code-group
```bash [Linux / macOS / WSL2]
# 1. 查 DNS 是否正常解析出 IP
nslookup github.com

# 2. 查目标主机对应端口是否开放（例如 SSH 22 端口）
nc -zv server_ip 22

# 3. 查 HTTPS 请求头、重定向与 TLS 握手细节
curl -Iv --connect-timeout 5 https://pypi.org/simple/

# 4. 查本机或服务器当前有哪些进程在监听哪些端口
ss -tulnp | grep -E "8888|6006"
```

```powershell [Windows PowerShell]
# 1. 查 DNS 解析
Resolve-DnsName github.com

# 2. 查目标主机与端口是否可达（替代 Linux 的 nc）
Test-NetConnection -ComputerName server_ip -Port 22

# 3. 查 HTTPS 响应头
curl.exe -Iv --connect-timeout 5 https://pypi.org/simple/

# 4. 查本机占用某端口的进程 PID
Get-NetTCPConnection -LocalPort 8888 | Select-Object LocalAddress, LocalPort, State, OwningProcess
```
:::

看懂常见报错的直接含义，能帮你省下大量无效搜索：

- `Could not resolve host`：DNS 解析失败，检查网卡 DNS 设置、校园网认证是否掉线或 `/etc/hosts` 是否写错。
- `Connection refused`：网络通了，但对方机器的该端口上**没有服务在监听**（或只监听了 `127.0.0.1`），先去目标机用 `ss -tulnp` 检查服务是否活着。
- `Connection timed out`：数据包被防火墙、路由策略丢弃，或不在校园网内网段（忘开 VPN）。
- `SSL certificate problem`：系统时间不对、校园网强制认证页劫持了 HTTPS，或公司/校园代理自签证书未信任。

## 5. 多工具代理与国内镜像源统一配置

很多同学困惑：“浏览器能访问，为什么终端里的 `git clone` 和 `curl` 却超时？”原因是命令行工具**默认不走浏览器插件**，而是读取 `HTTP_PROXY` / `HTTPS_PROXY` / `NO_PROXY` 环境变量，或读取各自的配置文件。

### 5.1 优先配国内镜像源（最稳、免折腾）

下载 Python 包、Conda 环境、Linux 软件包与 Hugging Face 开源模型，优先使用高校镜像源（具体配置见[第 06 节](/guide/operating-systems)和[第 11 节](/guide/python-env)），速度和稳定性通常远胜代理链路：

```bash
# uv / pip 国内镜像（清华源）
export UV_DEFAULT_INDEX="https://pypi.tuna.tsinghua.edu.cn/simple"

# Hugging Face 国内镜像（下载公开权重与数据集）
export HF_ENDPOINT="https://hf-mirror.com"
```

### 5.2 按需切换终端代理（绝不污染内网流量）

如果确有合规的网络代理环境，建议在 `~/.bashrc` 或 `~/.zshrc` 中封装两个开关函数，并且**务必写全 `NO_PROXY`**，否则连校内 GitLab、校园网内网和 `127.0.0.1` 本地服务也会被错误转发：

```bash [~/.bashrc]
proxy_on() {
  local addr="${1:-http://127.0.0.1:7890}"
  export http_proxy="$addr" https_proxy="$addr" all_proxy="$addr"
  export HTTP_PROXY="$addr" HTTPS_PROXY="$addr" ALL_PROXY="$addr"
  export NO_PROXY="localhost,127.0.0.1,::1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16,.local,.edu.cn"
  export no_proxy="$NO_PROXY"
  echo "Terminal proxy ON -> $addr"
}

proxy_off() {
  unset http_proxy https_proxy all_proxy HTTP_PROXY HTTPS_PROXY ALL_PROXY
  echo "Terminal proxy OFF"
}
```

对于 Git，更推荐**按域名定向配置代理**（只针对指定域名生效，完全不影响 Gitee 或实验室局域网仓库）：

```bash
# 仅针对 github.com 启用代理（不影响 gitee.com 或校内 GitLab）
git config --global http.https://github.com.proxy http://127.0.0.1:7890

# 随时撤销该配置
git config --global --unset http.https://github.com.proxy
```

::: tip WSL2 网络无缝衔接小技巧
在 Windows 11 22H2 及以上版本，可在 Windows 用户目录 `C:\Users\<用户名>\.wslconfig` 中开启镜像网络模式，让 WSL2 直接共享宿主机的校园 VPN、代理与 `localhost` 端口：

```ini [%USERPROFILE%\.wslconfig]
[wsl2]
networkingMode=mirrored
autoProxy=true
```

修改后在 PowerShell 中执行 `wsl --shutdown` 重启 WSL2 即生效。
:::

::: details 自查清单
- [ ] 我已经成功用 CARSI 机构登录在校外下载过一次中文或英文数据库论文
- [ ] 我清楚 `127.0.0.1` 与 `0.0.0.0` 的区别，启动 Jupyter / TensorBoard 时不再裸奔开放无密码端口
- [ ] 我会用 `nslookup` / `nc`（或 `Test-NetConnection`）和 `curl -Iv` 区分 DNS、端口与防火墙故障
- [ ] 我的终端代理配置中包含了内网与本机 `NO_PROXY` 白名单，不会误伤校内服务
:::

## 延伸资源

- [CARSI 资源共享平台](https://www.carsi.edu.cn/)：查询高校 CARSI 联邦认证及覆盖的中外文数据库。
- [Unpaywall](https://unpaywall.org/)：自动查找付费论文合法开放获取 PDF 的浏览器插件。
- [WSL2 网络配置官方文档](https://learn.microsoft.com/zh-cn/windows/wsl/networking)：镜像网络与共享宿主机代理的配置说明。
- [Everything curl](https://everything.curl.dev/)：用 `curl` 排查 HTTP、代理与证书问题的完整手册。
