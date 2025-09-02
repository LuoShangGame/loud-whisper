<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>大声密谋 - 加密对话工具</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        'macaron-pink': '#FFB6C1',
                        'macaron-blue': '#87CEEB',
                        'macaron-yellow': '#F0E68C',
                        'macaron-green': '#98FB98',
                        'macaron-purple': '#DDA0DD',
                        'macaron-orange': '#FFA07A',
                        'macaron-violet': '#a855f7',
                        'macaron-amber': '#f59e0b'
                    }
                }
            }
        }
    </script>
    <style>
        .tab-content {
            display: none;
        }
        .tab-content.active {
            display: block;
        }
        .tab-button.active {
            background-color: #87CEEB;
            color: white;
            border-bottom: 2px solid white;
            z-index: 10;
            position: relative;
        }
        
        .tab-content {
            margin-top: -1px;
        }
        
        .tab-content .max-w-5xl {
            border-radius: 16px;
        }
        
        /* 选项卡容器样式 */
        .tab-container {
            display: flex;
            justify-content: center;
            margin-bottom: 10px;
        }
        
        .tab-container .max-w-5xl {
            display: flex;
            justify-content: center;
            width: 100%;
            max-width: 1024px;
        }
        
        /* 分段控制器样式 */
        .segmented-control {
            display: flex;
            background-color: #f1f5f9;
            border-radius: 16px;
            padding: 6px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
            gap: 0;
            width: 100%;
            max-width: 1024px;
        }
        
        .segment-button {
            padding: 16px 32px;
            border: none;
            background: transparent;
            color: #64748b;
            font-weight: 600;
            font-size: 16px;
            border-radius: 12px;
            cursor: pointer;
            transition: all 0.3s ease;
            flex: 1;
            min-width: 140px;
            white-space: nowrap;
        }
        
        .segment-button:hover {
            background-color: rgba(255, 255, 255, 0.8);
            color: #475569;
            transform: translateY(-1px);
        }
        
        .segment-button.active {
            background: linear-gradient(135deg, #87CEEB, #DDA0DD);
            color: white;
            box-shadow: 0 4px 16px rgba(135, 206, 235, 0.3);
            transform: translateY(-2px);
        }
        
        @media (max-width: 768px) {
            .segment-button {
                padding: 12px 20px;
                font-size: 14px;
                min-width: 100px;
            }
            
            .segmented-control {
                padding: 4px;
                border-radius: 12px;
            }
        }

        /* 动画样式 */
        .animate-fade-in {
            animation: fadeIn 0.6s ease-in-out;
        }

        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .animate-slide-in-right {
            animation: slideInRight 0.4s ease-out;
        }

        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        .animate-slide-out-right {
            animation: slideOutRight 0.4s ease-in;
        }

        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }

        /* 进度条动画 */
        .progress-bar {
            animation: progress 5s linear;
        }

        @keyframes progress {
            from { width: 100%; }
            to { width: 0%; }
        }
        
        /* 模态框动画 */
        .animate-modal-in {
            animation: modalIn 0.3s ease-out;
        }

        @keyframes modalIn {
            from {
                opacity: 0;
                transform: scale(0.8) translateY(-20px);
            }
            to {
                opacity: 1;
                transform: scale(1) translateY(0);
            }
        }

        /* 通知图标样式 */
        .notification-icon {
            width: 24px;
            height: 24px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            font-size: 14px;
            background-color: rgba(255, 255, 255, 0.2);
            flex-shrink: 0;
        }

        /* 通知关闭按钮样式 */
        .notification-close-btn {
            width: 24px;
            height: 24px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            font-size: 16px;
            background-color: rgba(255, 255, 255, 0.1);
            transition: all 0.2s ease;
        }

        .notification-close-btn:hover {
            background-color: rgba(255, 255, 255, 0.2);
            transform: scale(1.1);
        }
    </style>
</head>
<body class="bg-gradient-to-br from-macaron-pink to-macaron-blue min-h-screen">
    <div class="container mx-auto px-4 py-8">
        <div class="text-center mb-8">
            <h1 class="text-4xl font-bold text-white mb-2">🔐 大声密谋</h1>
            <p class="text-white text-lg">加密对话工具 - 我可以在群里大声蛐蛐老板了</p>
        </div>

        <!-- 选项卡导航 -->
        <div class="tab-container">
            <div class="max-w-5xl w-full flex justify-center">
                <div class="segmented-control">
                    <button id="text-tab" class="segment-button active" data-tab="text">
                        📝 文本加密
                    </button>
                    <button id="image-tab" class="segment-button" data-tab="image">
                        🖼️ 图片隐文
                    </button>
                </div>
            </div>
        </div>

        <!-- 文本加密选项卡 -->
        <div id="text-content" class="tab-content active">
            <div class="max-w-5xl mx-auto bg-white rounded-t-none rounded-b-2xl shadow-2xl p-8 border-t-0">
                <h2 class="text-2xl font-bold text-macaron-blue mb-6 text-center">文本加密解密</h2>
                
                <!-- 自定义字符设置 -->
                <div class="mb-6 p-4 bg-gray-100 rounded-lg animate-fade-in border border-gray-200">
                    <h3 class="text-lg font-semibold text-gray-800 mb-3">自定义字符与分隔符</h3>
                    
                    <!-- 字符设置 -->
                    <div class="mb-4">
                        <h4 class="text-md font-medium text-gray-700 mb-2">自定义字符 (至少3个)</h4>
                        <div class="flex items-center flex-wrap gap-3 mb-3">
                            <div id="custom-chars" class="flex flex-wrap gap-2">
                                <input type="text" class="char-input w-12 h-12 text-center border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-macaron-blue focus:border-macaron-blue bg-white text-lg font-medium" maxlength="1" value="玛" data-index="0">
                                <input type="text" class="char-input w-12 h-12 text-center border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-macaron-blue focus:border-macaron-blue bg-white text-lg font-medium" maxlength="1" value="卡" data-index="1">
                                <input type="text" class="char-input w-12 h-12 text-center border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-macaron-blue focus:border-macaron-blue bg-white text-lg font-medium" maxlength="1" value="巴" data-index="2">
                            </div>
                            <div class="flex items-center space-x-3">
                                <button id="add-char" class="w-12 h-12 bg-macaron-green text-white text-2xl font-bold rounded-lg flex items-center justify-center hover:bg-opacity-80 transition-all transform hover:scale-105 active:scale-95 shadow-sm">
                                    +
                                </button>
                                <button id="remove-char" class="w-12 h-12 bg-red-400 text-white text-2xl font-bold rounded-lg flex items-center justify-center hover:bg-opacity-80 transition-all transform hover:scale-105 active:scale-95 shadow-sm">
                                    -
                                </button>
                                <button id="reset-chars" class="px-4 py-2 bg-gray-500 text-white font-semibold rounded-lg hover:bg-opacity-80 transition-all transform hover:scale-105 active:scale-95 shadow-sm">
                                    重置
                                </button>
                            </div>
                        </div>
                    </div>
                    
                    <!-- 分隔符设置 -->
                    <div class="mb-3">
                        <h4 class="text-md font-medium text-gray-700 mb-2">分隔符</h4>
                        <div class="flex items-center space-x-3">
                            <input type="text" id="separator-input" class="w-12 h-12 text-center border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-macaron-blue focus:border-macaron-blue bg-white text-lg font-medium" maxlength="1" value="咔">
                            <button id="reset-separator" class="px-4 py-2 bg-gray-500 text-white font-semibold rounded-lg hover:bg-opacity-80 transition-all transform hover:scale-105 active:scale-95 shadow-sm">
                                重置分隔符
                            </button>
                        </div>
                    </div>
                    
                    <p class="text-sm text-gray-500 mt-2">字符不能重复,建议使用单字符。分隔符用于分隔加密后的字符组合，确保解密准确性。</p>
                    
                    <!-- 当前配置信息 -->
                    <div class="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <p class="text-xs text-blue-700">
                            <strong>当前配置：</strong>字符: <span id="current-chars-display">玛卡巴</span> | 分隔符: <span id="current-separator-display">咔</span>
                        </p>
                    </div>
                </div>

                <!-- 密钥设置 -->
                <div class="mb-6 p-4 bg-macaron-purple bg-opacity-30 rounded-lg animate-fade-in">
                    <h3 class="text-lg font-semibold text-macaron-purple mb-3">🔑 密钥设置（可选）</h3>
                    <div class="flex items-center space-x-4">
                        <input type="text" id="encryption-key" placeholder="请输入密钥（留空则不使用密钥）" class="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-macaron-purple">
                        <button id="generate-key" class="px-4 py-2 bg-macaron-purple text-white rounded-lg hover:bg-opacity-80 transition-all transform hover:scale-105">
                            生成随机密钥
                        </button>
                    </div>
                    <p class="text-sm text-gray-600 mt-2">密钥将增强加密安全性，解密时必须使用相同的密钥</p>
                </div>

                <!-- 统一的输入框 -->
                <div class="mb-6 animate-fade-in">
                    <h3 class="text-xl font-semibold text-gray-800 mb-4">输入文本*</h3>
                    <div class="relative">
                        <textarea id="input-text" placeholder="请输入要加密的明文或要解密的密文..." class="w-full h-36 p-4 border-2 border-yellow-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 resize-none transition-all bg-yellow-50 text-gray-800"></textarea>
                        <div class="absolute bottom-3 left-4 text-xs text-gray-500">
                            支持中英文混合文本,智能识别输入类型
                        </div>
                        <div class="absolute bottom-3 right-4 text-xs text-gray-500">
                            <span id="char-count-display">0</span>/2000
                        </div>
                    </div>
                </div>

                <!-- 操作按钮 -->
                <div class="flex space-x-4 mb-6">
                    <button id="encrypt-btn" class="flex-1 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 active:scale-95 shadow-lg">
                        🔒 加密明文
                    </button>
                    <button id="decrypt-btn" class="flex-1 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-cyan-600 transition-all transform hover:scale-105 active:scale-95 shadow-lg">
                        🔓 解密密文
                    </button>
                </div>

                <!-- 结果显示区域 -->
                <div id="result-area" class="hidden animate-fade-in">
                    <h3 class="text-xl font-semibold text-gray-800 mb-4">加密结果</h3>
                    <div class="relative">
                        <textarea id="result-text" readonly class="w-full h-36 p-4 border-2 border-green-300 rounded-lg bg-green-50 resize-none transition-all text-gray-800"></textarea>
                        <button id="copy-result" class="absolute top-3 right-3 px-3 py-1 bg-macaron-green text-white text-sm rounded hover:bg-opacity-80 transition-all transform hover:scale-105 shadow-sm">
                            📋
                        </button>
                        <div class="absolute bottom-3 left-4 text-xs text-gray-500">
                            使用"<span id="current-separator">咔</span>"作为分隔符
                        </div>
                        <div class="absolute bottom-3 right-4 text-xs text-gray-500">
                            长度: <span id="result-length">0</span> 字符
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 图片隐文选项卡 -->
        <div id="image-content" class="tab-content">
            <div class="max-w-5xl mx-auto bg-white rounded-t-none rounded-b-2xl shadow-2xl p-8 border-t-0">
                <h2 class="text-2xl font-bold text-macaron-blue mb-6 text-center">图片隐文</h2>
                
                <div class="space-y-6">
                    <div>
                        <h3 class="text-xl font-semibold text-macaron-purple mb-4">📤 上传图片</h3>
                        <div class="border-2 border-dashed border-macaron-blue rounded-lg p-8 text-center hover:border-macaron-purple transition-all duration-300">
                            <input type="file" id="image-upload" accept="image/*" class="hidden">
                            <label for="image-upload" class="cursor-pointer">
                                <div class="text-6xl mb-4 transform hover:scale-110 transition-transform duration-300">🖼️</div>
                                <p class="text-lg text-gray-600 mb-2">点击选择图片或拖拽图片到此处</p>
                                <p class="text-sm text-gray-500">支持 JPG, PNG, GIF, WebP 格式</p>
                        <p class="text-xs text-gray-400 mt-1">输出图片将保持与原图相同的格式，文件大小相近</p>
                            </label>
                        </div>
                        <div id="image-preview" class="hidden mt-4 animate-fade-in">
                            <img id="preview-img" class="max-w-full h-auto rounded-lg shadow-lg" alt="预览图片">
                        </div>
                    </div>

                    <!-- 图片隐文密钥设置 -->
                    <div class="p-4 bg-macaron-purple bg-opacity-30 rounded-lg animate-fade-in">
                        <h3 class="text-lg font-semibold text-macaron-purple mb-3">🔑 密钥设置（可选）</h3>
                        <input type="text" id="image-key" placeholder="请输入密钥（留空则不使用密钥）" class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-macaron-purple transition-all focus:scale-[1.02]">
                        <p class="text-sm text-gray-600 mt-2">密钥将增强图片隐文的安全性，解密时必须使用相同的密钥</p>
                    </div>

                    <div>
                        <h3 class="text-xl font-semibold text-macaron-purple mb-4">💬 隐藏文本</h3>
                        <div class="relative">
                            <textarea id="hidden-text" placeholder="请输入要隐藏在图片中的文本..." class="w-full h-32 p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-macaron-blue resize-none transition-all focus:scale-[1.02]"></textarea>
                            <div class="absolute bottom-2 right-2 text-xs text-gray-500">
                                <span id="hidden-text-count">0</span>/500
                            </div>
                        </div>
                    </div>

                    <div class="flex space-x-4">
                        <button id="hide-text-btn" class="flex-1 py-3 bg-macaron-blue text-white font-semibold rounded-lg hover:bg-opacity-80 transition-all">
                            🔒 隐藏文本到图片
                        </button>
                        <button id="extract-text-btn" class="flex-1 py-3 bg-macaron-orange text-white font-semibold rounded-lg hover:bg-opacity-80 transition-all">
                            🔓 从图片提取文本
                        </button>
                    </div>
                </div>

                <!-- 结果显示区域 -->
                <div id="image-result" class="hidden mt-6">
                    <h3 class="text-xl font-semibold text-macaron-purple mb-4">📋 处理结果</h3>
                    <div id="result-content" class="p-4 bg-gray-50 rounded-lg">
                        <!-- 结果内容将在这里显示 -->
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- 错误提示框容器 -->
    <div id="notification-container" class="fixed top-4 right-4 z-50 space-y-2"></div>
    
    <!-- 确认模态框 -->
    <div id="confirm-modal" class="fixed inset-0 bg-black bg-opacity-50 z-50 hidden flex items-center justify-center">
        <div class="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 animate-modal-in">
            <!-- 模态框头部 -->
            <div class="bg-gradient-to-r from-macaron-blue to-macaron-purple rounded-t-2xl p-4">
                <div class="flex items-center justify-between">
                    <h3 class="text-lg font-semibold text-white flex items-center">
                        <span class="mr-2">⚠️</span>
                        确认操作
                    </h3>
                    <button id="confirm-modal-close" class="text-white hover:text-gray-200 transition-colors">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                        </svg>
                    </button>
                </div>
            </div>
            
            <!-- 模态框内容 -->
            <div class="p-6">
                <div id="confirm-modal-content" class="text-gray-700 mb-6">
                    <!-- 内容将在这里显示 -->
                </div>
                
                <!-- 模态框按钮 -->
                <div class="flex space-x-3">
                    <button id="confirm-modal-cancel" class="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors">
                        取消
                    </button>
                    <button id="confirm-modal-confirm" class="flex-1 px-4 py-2 bg-gradient-to-r from-macaron-blue to-macaron-purple text-white rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all transform hover:scale-105">
                        确认
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- 使用说明卡片 -->
    <div class="container mx-auto px-4 mt-12 mb-8">
        <div class="max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl p-8 animate-fade-in">
            <h3 class="text-2xl font-semibold text-macaron-purple mb-6 text-center">📖 使用说明</h3>
            
            <!-- 安全提示 -->
            <div class="mb-6 p-4 bg-green-100 border border-green-300 rounded-lg">
                <div class="flex items-center justify-center space-x-2">
                    <span class="text-green-600 text-lg">🔒</span>
                    <p class="text-green-800 font-medium text-center">
                        <strong>安全提示：</strong>所有操作均在浏览器本地执行，您的数据不会上传到任何服务器，确保隐私安全
                    </p>
                </div>
            </div>
            
            <div class="flex justify-center">
                <div class="grid md:grid-cols-2 gap-8 md:gap-40 max-w-5xl">
                    <div class="space-y-4">
                        <h4 class="font-semibold text-macaron-blue text-lg text-center">🔐 文本加密解密</h4>
                        <ul class="text-sm text-gray-600 space-y-2">
                            <li class="flex items-start space-x-3">
                                <span class="w-5 h-5 bg-macaron-blue text-white rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-0.5">1</span>
                                <span>设置自定义字符（3-10个）</span>
                            </li>
                            <li class="flex items-start space-x-3">
                                <span class="w-5 h-5 bg-macaron-blue text-white rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-0.5">2</span>
                                <span>可选：设置密钥增强安全性</span>
                            </li>
                            <li class="flex items-start space-x-3">
                                <span class="w-5 h-5 bg-macaron-blue text-white rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-0.5">3</span>
                                <span>输入要加密的明文或要解密的密文</span>
                            </li>
                            <li class="flex items-start space-x-3">
                                <span class="w-5 h-5 bg-macaron-blue text-white rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-0.5">4</span>
                                <span>点击对应按钮进行处理</span>
                            </li>
                            <li class="flex items-start space-x-3">
                                <span class="w-5 h-5 bg-macaron-blue text-white rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-0.5">5</span>
                                <span>复制结果到剪贴板</span>
                            </li>
                        </ul>
                    </div>
                    <div class="space-y-4">
                        <h4 class="font-semibold text-macaron-blue text-lg text-center">🖼️ 图片隐文</h4>
                        <ul class="text-sm text-gray-600 space-y-2">
                            <li class="flex items-start space-x-3">
                                <span class="w-5 h-5 bg-macaron-orange text-white rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-0.5">1</span>
                                <span>上传要处理的图片</span>
                            </li>
                            <li class="flex items-start space-x-3">
                                <span class="w-5 h-5 bg-macaron-orange text-white rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-0.5">2</span>
                                <span>可选：设置密钥增强安全性</span>
                            </li>
                            <li class="flex items-start space-x-3">
                                <span class="w-5 h-5 bg-macaron-orange text-white rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-0.5">3</span>
                                <span>输入要隐藏的文本</span>
                            </li>
                            <li class="flex items-start space-x-3">
                                <span class="w-5 h-5 bg-macaron-orange text-white rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-0.5">4</span>
                                <span>选择隐藏或提取操作</span>
                            </li>
                            <li class="flex items-start space-x-3">
                                <span class="w-5 h-5 bg-macaron-orange text-white rounded-full flex items-center justify-center text-xs flex-shrink-0 mt-0.5">5</span>
                                <span>预览并下载处理后的图片</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            
            <div class="mt-6 p-4 bg-macaron-yellow bg-opacity-30 rounded-lg">
                <div class="space-y-3">
                    <p class="text-sm text-center text-gray-700">
                        <strong>💡 重要提示：</strong>密钥是可选的，但使用密钥可以显著提高加密安全性。解密时必须使用与加密时完全相同的密钥、自定义字符顺序和分隔符，否则无法正确解密！
                    </p>
                    <p class="text-sm text-center text-gray-700">
                        <strong>⚠️ 重复加密保护：</strong>系统会自动检测已加密图片，防止意外覆盖重要数据。如果检测到图片已包含隐藏文本，会提示您确认是否覆盖。
                    </p>
                    <p class="text-sm text-center text-gray-700">
                        <strong>📱 技术说明：</strong>本工具使用HTML5 Canvas和JavaScript实现，支持主流浏览器，无需安装任何软件，所有操作均在浏览器本地执行，确保数据安全。
                    </p>
                </div>
            </div>
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>
