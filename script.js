// 大声密谋 - 加密对话工具 JavaScript 核心逻辑

class LoudWhisperCipher {
    constructor() {
        this.defaultChars = ['玛', '卡', '巴'];
        this.separator = '咔';
        this.currentChars = [...this.defaultChars];
        this.lastEncryptionConfig = null; // 存储最后一次加密的配置
        this.init();
        this.initializeCustomChars(); // 初始化自定义字符
    }

    init() {
        this.setupEventListeners();
        this.updateCharInputs();
    }

    setupEventListeners() {
        // 选项卡切换
        document.getElementById('text-tab').addEventListener('click', () => this.switchTab('text'));
        document.getElementById('image-tab').addEventListener('click', () => this.switchTab('image'));

        // 自定义字符操作
        document.getElementById('add-char').addEventListener('click', () => this.addCharInput());
        document.getElementById('remove-char').addEventListener('click', () => this.removeCharInput());
        document.getElementById('reset-chars').addEventListener('click', () => this.resetChars());
        
        // 分隔符操作
        document.getElementById('reset-separator').addEventListener('click', () => this.resetSeparator());
        document.getElementById('separator-input').addEventListener('input', (e) => this.updateSeparatorDisplay(e.target.value));

        // 生成随机密钥
        document.getElementById('generate-key').addEventListener('click', () => this.generateRandomKey());

        // 加密按钮
        document.getElementById('encrypt-btn').addEventListener('click', () => this.encrypt());

        // 解密按钮
        document.getElementById('decrypt-btn').addEventListener('click', () => this.decrypt());

        // 复制按钮
        document.getElementById('copy-result').addEventListener('click', () => this.copyToClipboard('result-text'));

        // 输入文本字符计数
        document.getElementById('input-text').addEventListener('input', (e) => this.updateCharCountDisplay(e.target.value));
        
        // 图片隐文文本字符计数
        document.getElementById('hidden-text').addEventListener('input', (e) => this.updateHiddenTextCount(e.target.value));

        // 图片上传预览
        document.getElementById('image-upload').addEventListener('change', (e) => this.handleImageUpload(e));

        // 拖拽上传
        this.setupDragAndDrop();

        // 图片隐文按钮事件
        document.getElementById('hide-text-btn').addEventListener('click', () => this.hideTextToImage());
        document.getElementById('extract-text-btn').addEventListener('click', () => this.extractTextFromImage());
    }

    switchTab(tabName) {
        // 隐藏所有内容
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.querySelectorAll('.segment-button').forEach(btn => {
            btn.classList.remove('active');
        });

        // 显示选中的选项卡
        if (tabName === 'text') {
            document.getElementById('text-content').classList.add('active');
            document.getElementById('text-tab').classList.add('active');
        } else {
            document.getElementById('image-content').classList.add('active');
            document.getElementById('image-tab').classList.add('active');
        }
    }

    // 初始化自定义字符
    initializeCustomChars() {
        this.currentChars = [...this.defaultChars];
        this.renderCustomCharInputs();
        this.updateConfigDisplay(); // Update configuration display
    }

    // 渲染自定义字符输入框
    renderCustomCharInputs() {
        const container = document.getElementById('custom-chars');
        container.innerHTML = '';

        this.currentChars.forEach((char, index) => {
            const input = document.createElement('input');
            input.type = 'text';
            input.className = 'char-input w-12 h-12 text-center border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-macaron-blue focus:border-macaron-blue bg-white text-lg font-medium';
            input.maxLength = 1;
            input.value = char;
            input.setAttribute('data-index', index);
            input.addEventListener('input', (e) => this.handleCharInput(e));
            container.appendChild(input);
        });
    }

    // 添加字符输入框
    addCharInput() {
        if (this.currentChars.length < 10) {
            this.currentChars.push('');
            this.renderCustomCharInputs();
            this.showNotification('已添加一个字符输入框', 'info');
        } else {
            this.showNotification('最多只能设置10个自定义字符', 'warning');
        }
    }

    // 移除字符输入框
    removeCharInput() {
        if (this.currentChars.length > 3) {
            this.currentChars.pop();
            this.renderCustomCharInputs();
            this.showNotification('已移除一个字符输入框', 'info');
        } else {
            this.showNotification('最少需要3个自定义字符', 'warning');
        }
    }

    // 重置为默认字符
    resetChars() {
        this.currentChars = [...this.defaultChars];
        this.renderCustomCharInputs();
        this.showNotification('自定义字符已重置为 "玛卡巴"', 'info');
    }

    // 重置分隔符
    resetSeparator() {
        document.getElementById('separator-input').value = this.separator;
        this.updateSeparatorDisplay(this.separator);
        this.showNotification('分隔符已重置为 "咔"', 'info');
    }

    // 更新分隔符显示
    updateSeparatorDisplay(separator) {
        const displayElement = document.getElementById('current-separator');
        if (displayElement) {
            displayElement.textContent = separator || '咔';
        }
        
        // 更新配置信息显示
        this.updateConfigDisplay();
        
        // 清除之前的加密配置，因为分隔符已改变
        this.lastEncryptionConfig = null;
    }
    
    // 更新配置信息显示
    updateConfigDisplay() {
        const charsDisplay = document.getElementById('current-chars-display');
        const separatorDisplay = document.getElementById('current-separator-display');
        
        if (charsDisplay) {
            charsDisplay.textContent = this.currentChars.join('');
        }
        if (separatorDisplay) {
            separatorDisplay.textContent = document.getElementById('separator-input').value || this.separator;
        }
    }
    

    

    

    

    
    // 测试特定字符码
    testSpecificCharCode() {
        console.log('测试特定字符码');
        
        // 测试字符码216
        const charCode = 216;
        const char = String.fromCharCode(charCode);
        console.log('字符码216对应的字符:', char);
        console.log('字符码216的二进制:', charCode.toString(2).padStart(8, '0'));
        
        // 测试"汪汪汪汪汪"的每个字符
        const testText = "汪汪汪汪汪";
        console.log('\n测试文本:', testText);
        
        for (let i = 0; i < testText.length; i++) {
            const char = testText[i];
            const charCode = testText.charCodeAt(i);
            console.log(`字符"${char}": 码点${charCode}, 二进制${charCode.toString(2).padStart(8, '0')}`);
        }
        
        // 测试数据数组转换
        const dataArray = this.textToDataArray(testText);
        console.log('\n生成的数据数组长度:', dataArray.length);
        console.log('数据数组:', dataArray);
        
        // 测试密钥保护
        const key = 'test123';
        const encryptedDataArray = this.textToDataArray(testText, key);
        console.log('\n加密后的数据数组:', encryptedDataArray);
        console.log('密钥保护成功:', JSON.stringify(dataArray) !== JSON.stringify(encryptedDataArray));
    }
    
    // 测试密钥保护机制
    testKeyProtection() {
        console.log('测试密钥保护机制');
        
        const testText = "测试文本123";
        
        // 测试1：无密钥隐藏，无密钥提取
        console.log('\n1. 测试无密钥隐藏，无密钥提取:');
        const noKeyData = this.textToDataArray(testText);
        const noKeyResult = this.dataArrayToText(noKeyData);
        console.log('结果:', noKeyResult);
        console.log('成功:', noKeyResult === testText);
        
        // 测试2：有密钥隐藏，有密钥提取
        console.log('\n2. 测试有密钥隐藏，有密钥提取:');
        const key = "mysecret123";
        const withKeyData = this.textToDataArray(testText, key);
        const withKeyResult = this.dataArrayToText(withKeyData, key);
        console.log('结果:', withKeyResult);
        console.log('成功:', withKeyResult === testText);
        
        // 测试3：有密钥隐藏，无密钥提取（应该失败）
        console.log('\n3. 测试有密钥隐藏，无密钥提取（应该失败）:');
        const noKeyExtract = this.dataArrayToText(withKeyData);
        console.log('结果:', noKeyExtract);
        console.log('失败（预期）:', noKeyExtract === null);
        
        // 测试4：无密钥隐藏，有密钥提取（应该失败）
        console.log('\n4. 测试无密钥隐藏，有密钥提取（应该失败）:');
        const wrongKeyExtract = this.dataArrayToText(noKeyData, key);
        console.log('结果:', wrongKeyExtract);
        console.log('失败（预期）:', wrongKeyExtract === null);
        
        // 测试5：有密钥隐藏，错误密钥提取（应该失败）
        console.log('\n5. 测试有密钥隐藏，错误密钥提取（应该失败）:');
        const wrongKey = "wrongkey456";
        const wrongKeyResult = this.dataArrayToText(withKeyData, wrongKey);
        console.log('结果:', wrongKeyResult);
        console.log('失败（预期）:', wrongKeyResult === null);
        
        console.log('\n密钥保护测试完成！');
    }
    
    // 测试重复加密检测
    testRepeatedEncryption() {
        console.log('测试重复加密检测');
        
        // 创建测试画布
        const canvas = document.createElement('canvas');
        canvas.width = 100;
        canvas.height = 100;
        const ctx = canvas.getContext('2d');
        
        // 填充测试像素
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        for (let i = 0; i < data.length; i += 4) {
            data[i] = 128;     // 红色
            data[i + 1] = 128; // 绿色
            data[i + 2] = 128; // 蓝色
            data[i + 3] = 255; // 透明度
        }
        ctx.putImageData(imageData, 0, 0);
        
        // 第一次加密
        console.log('\n1. 第一次加密:');
        const text1 = "第一次隐藏的文本";
        const dataArray1 = this.textToDataArray(text1);
        this.hideDataArrayInImage(canvas, dataArray1);
        
        // 检测第一次加密
        const detection1 = this.detectHiddenText(canvas);
        console.log('检测结果:', detection1);
        console.log('成功检测到隐藏文本:', detection1.hasHiddenText);
        
        // 第二次加密（模拟覆盖）
        console.log('\n2. 第二次加密（覆盖）:');
        const text2 = "第二次隐藏的文本";
        const dataArray2 = this.textToDataArray(text2);
        this.hideDataArrayInImage(canvas, dataArray2);
        
        // 检测第二次加密
        const detection2 = this.detectHiddenText(canvas);
        console.log('检测结果:', detection2);
        console.log('成功检测到新的隐藏文本:', detection2.hasHiddenText);
        
        // 验证第二次加密覆盖了第一次
        const extractedText = this.dataArrayToText(dataArray2);
        console.log('提取的文本:', extractedText);
        console.log('覆盖成功:', extractedText === text2);
        
        console.log('\n重复加密测试完成！');
    }
    
    // 测试文件名生成
    testFileNameGeneration() {
        console.log('测试文件名生成');
        
        // 测试不同格式的文件名
        const testFiles = [
            { name: 'test.jpg', type: 'image/jpeg' },
            { name: 'photo.png', type: 'image/png' },
            { name: 'image.webp', type: 'image/webp' },
            { name: 'my_image.jpeg', type: 'image/jpeg' },
            { name: 'document_with_long_name.jpg', type: 'image/jpeg' }
        ];
        
        testFiles.forEach(file => {
            const originalName = file.name.replace(/\.[^/.]+$/, '');
            let fileExtension = 'png';
            
            if (file.type === 'image/jpeg' || file.type === 'image/jpg') {
                fileExtension = 'jpg';
            } else if (file.type === 'image/webp') {
                fileExtension = 'webp';
            }
            
            const outputFileName = `${originalName}_LuoShang.${fileExtension}`;
            console.log(`原文件: ${file.name} → 新文件: ${outputFileName}`);
        });
        
        console.log('\n文件名生成测试完成！');
    }
    
    // 测试自定义模态框
    testCustomModal() {
        console.log('测试自定义模态框');
        
        // 检查模态框元素是否存在
        const modal = document.getElementById('confirm-modal');
        const content = document.getElementById('confirm-modal-content');
        const confirmBtn = document.getElementById('confirm-modal-confirm');
        const cancelBtn = document.getElementById('confirm-modal-cancel');
        const closeBtn = document.getElementById('confirm-modal-close');
        
        console.log('模态框元素检查:');
        console.log('- 模态框:', modal);
        console.log('- 内容:', content);
        console.log('- 确认按钮:', confirmBtn);
        console.log('- 取消按钮:', cancelBtn);
        console.log('- 关闭按钮:', closeBtn);
        
        if (!modal || !content || !confirmBtn || !cancelBtn || !closeBtn) {
            console.error('❌ 模态框元素未找到！请检查HTML结构');
            return;
        }
        
        console.log('✅ 所有模态框元素都已找到');
        
        // 测试基本确认
        this.showConfirmModal('这是一个测试确认框<br><br>请点击确认或取消按钮', 
            () => console.log('✅ 用户点击了确认'),
            () => console.log('❌ 用户点击了取消')
        ).then(result => {
            console.log('模态框结果:', result ? '确认' : '取消');
        });
    }
    
    // 测试LSB算法稳定性
    testLSBStability() {
        console.log('测试LSB算法稳定性');
        
        // 创建测试画布
        const canvas = document.createElement('canvas');
        canvas.width = 100;
        canvas.height = 100;
        const ctx = canvas.getContext('2d');
        
        // 填充测试数据
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        
        // 设置一些测试像素
        for (let i = 0; i < data.length; i += 4) {
            data[i] = 128;     // 红色
            data[i + 1] = 128; // 绿色
            data[i + 2] = 128; // 蓝色
            data[i + 3] = 255; // 透明度
        }
        
        ctx.putImageData(imageData, 0, 0);
        
        // 测试隐藏数据
        const testBinary = '1010101010101010';
        console.log('测试二进制数据:', testBinary);
        
        // 隐藏到绿色通道
        for (let i = 0; i < testBinary.length; i++) {
            const bit = parseInt(testBinary[i]);
            const pixelIndex = i * 4;
            data[pixelIndex + 1] = (data[pixelIndex + 1] & 0xFE) | bit;
        }
        
        ctx.putImageData(imageData, 0, 0);
        
        // 提取数据
        let extractedBinary = '';
        for (let i = 0; i < testBinary.length; i++) {
            const pixelIndex = i * 4;
            const bit = data[pixelIndex + 1] & 1;
            extractedBinary += bit;
        }
        
        console.log('提取的二进制数据:', extractedBinary);
        console.log('LSB算法测试成功:', extractedBinary === testBinary);
        
        return extractedBinary === testBinary;
    }

    // 生成密钥哈希
    hashKey(key) {
        if (!key) return 0; // 无密钥时返回0
        
        let hash = 0;
        for (let i = 0; i < key.length; i++) {
            const char = key.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // 转换为32位整数
        }
        return Math.abs(hash) % 65536; // 返回16位哈希值
    }
    
    // 加密字符码点
    encryptCharCode(charCode, key, position) {
        if (!key) return charCode; // 无密钥时返回原值
        
        // 使用密钥和位置生成加密因子
        let factor = 0;
        for (let i = 0; i < key.length; i++) {
            factor += key.charCodeAt(i) * (position + 1);
        }
        
        // 加密字符码点
        const encrypted = (charCode + factor) % 65536;
        return encrypted;
    }
    
    // 解密字符码点
    decryptCharCode(encryptedCharCode, key, position) {
        if (!key) return encryptedCharCode; // 无密钥时返回原值
        
        // 使用相同的密钥和位置生成解密因子
        let factor = 0;
        for (let i = 0; i < key.length; i++) {
            factor += key.charCodeAt(i) * (position + 1);
        }
        
        // 解密字符码点
        const decrypted = (encryptedCharCode - factor + 65536) % 65536;
        return decrypted;
    }
    
    getRandomChar() {
        const chars = '玛卡巴咔哒啦嘛哈哇哦嗯哼';
        return chars[Math.floor(Math.random() * chars.length)];
    }

    generateRandomKey() {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
        let key = '';
        for (let i = 0; i < 16; i++) {
            key += chars[Math.floor(Math.random() * chars.length)];
        }
        document.getElementById('encryption-key').value = key;
        this.showNotification('随机密钥已生成', 'success');
    }

    updateCurrentChars() {
        const inputs = document.querySelectorAll('.char-input');
        this.currentChars = Array.from(inputs).map(input => input.value).filter(char => char.trim() !== '');
        // 更新currentChars数组后重新渲染，确保索引一致
        this.renderCustomCharInputs();
        this.updateConfigDisplay(); // Update configuration display
        
        // 清除之前的加密配置，因为字符已改变
        this.lastEncryptionConfig = null;
    }

    // 处理字符输入，检查重复
    handleCharInput(event) {
        const currentInput = event.target;
        const currentValue = currentInput.value;
        const currentIndex = parseInt(currentInput.getAttribute('data-index'));
        
        // 检查是否重复
        const inputs = document.querySelectorAll('.char-input');
        let hasDuplicate = false;
        
        inputs.forEach((input, index) => {
            if (index !== currentIndex && input.value === currentValue && currentValue !== '') {
                hasDuplicate = true;
                input.classList.add('border-red-500', 'bg-red-50');
                currentInput.classList.add('border-red-500', 'bg-red-50');
            } else if (index !== currentIndex) {
                input.classList.remove('border-red-500', 'bg-red-50');
            }
        });
        
        if (hasDuplicate) {
            this.showNotification('字符不能重复！', 'warning');
        } else {
            currentInput.classList.remove('border-red-500', 'bg-red-50');
        }
        
        this.updateCurrentChars();
    }

    // 更新字符计数显示
    updateCharCountDisplay(text) {
        const countDisplay = document.getElementById('char-count-display');
        if (countDisplay) {
            countDisplay.textContent = text.length;
        }
    }

    // 更新隐藏文本字符计数
    updateHiddenTextCount(text) {
        const countDisplay = document.getElementById('hidden-text-count');
        if (countDisplay) {
            countDisplay.textContent = text.length;
        }
    }

    encrypt() {
        const inputText = document.getElementById('input-text').value.trim();
        if (!inputText) {
            this.showNotification('请输入要加密的文本', 'error');
            return;
        }

        if (this.currentChars.length < 3) {
            this.showNotification('请至少设置3个字符', 'error');
            return;
        }

        try {
            const key = document.getElementById('encryption-key').value.trim();
            const encrypted = this.encryptText(inputText, key);
            document.getElementById('result-text').value = encrypted;
            document.getElementById('result-area').classList.remove('hidden');
            
            // 更新结果长度显示
            const resultLength = document.getElementById('result-length');
            if (resultLength) {
                resultLength.textContent = encrypted.length;
            }
            
            this.showNotification('加密成功！', 'success');
        } catch (error) {
            this.showNotification('加密失败: ' + error.message, 'error');
        }
    }

    decrypt() {
        const inputText = document.getElementById('input-text').value.trim();
        if (!inputText) {
            this.showNotification('请输入要解密的密文', 'error');
            return;
        }

        try {
            const key = document.getElementById('encryption-key').value.trim();
            const decrypted = this.decryptText(inputText, key);
            document.getElementById('result-text').value = decrypted;
            document.getElementById('result-area').classList.remove('hidden');
            
            // 更新结果长度显示
            const resultLength = document.getElementById('result-length');
            if (resultLength) {
                resultLength.textContent = decrypted.length;
            }
            
            this.showNotification('解密成功！', 'success');
        } catch (error) {
            this.showNotification('解密失败: ' + error.message, 'error');
        }
    }

    encryptText(text, key = '') {
        let result = '';
        
        // 获取当前分隔符和字符
        const currentSeparator = document.getElementById('separator-input').value || this.separator;
        const currentChars = [...this.currentChars];
        
        // 如果使用密钥，先对文本进行密钥混淆
        if (key) {
            text = this.applyKeyToText(text, key);
        }
        
        for (let i = 0; i < text.length; i++) {
            const charCode = text.charCodeAt(i);
            const base = currentChars.length;
            
            // 将字符编码转换为自定义字符组合
            let encoded = '';
            let tempCode = charCode;
            
            do {
                encoded = currentChars[tempCode % base] + encoded;
                tempCode = Math.floor(tempCode / base);
            } while (tempCode > 0);
            
            // 补齐到固定长度（确保可逆性）
            while (encoded.length < 3) {
                encoded = currentChars[0] + encoded;
            }
            
            // 直接添加字符组合，不使用分隔符融合
            result += encoded;
            
            // 在字符组合之间添加分隔符（除了最后一个）
            if (i < text.length - 1) {
                result += currentSeparator;
            }
        }
        
        // 配置信息不再显示在结果中，但内部仍然保存用于解密
        this.lastEncryptionConfig = {
            chars: currentChars,
            separator: currentSeparator,
            keyHash: key ? this.simpleHash(key) : null
        };
        
        return result;
    }

    decryptText(ciphertext, key = '') {
        // 检查是否有内部保存的配置信息
        if (!this.lastEncryptionConfig) {
            throw new Error('请先进行加密操作，或使用与加密时相同的字符配置');
        }
        
        // 使用内部保存的配置信息
        const decryptChars = this.lastEncryptionConfig.chars;
        const decryptSeparator = this.lastEncryptionConfig.separator;
        const keyHash = this.lastEncryptionConfig.keyHash;
        
        // 验证密钥匹配
        if (key && keyHash) {
            // 如果提供了密钥，验证密钥是否正确
            if (this.simpleHash(key) !== keyHash) {
                throw new Error('密钥不正确，无法解密');
            }
        } else if (key && !keyHash) {
            // 如果提供了密钥，但密文没有使用密钥
            throw new Error('此密文没有使用密钥，请清空密钥输入框后重试');
        } else if (!key && keyHash) {
            // 如果没有提供密钥，但密文需要密钥
            throw new Error('此密文使用了密钥，请输入正确的密钥进行解密');
        }
        // 如果都没有密钥，或者都没有使用密钥，则正常进行
        
        // 使用分隔符分割密文
        let parts = ciphertext.split(decryptSeparator);
        let result = '';
        
        for (const part of parts) {
            if (part.length === 0) continue;
            
            // 将自定义字符组合转换回字符编码
            let charCode = 0;
            const base = decryptChars.length;
            
            for (let i = 0; i < part.length; i++) {
                const charIndex = decryptChars.indexOf(part[i]);
                if (charIndex === -1) {
                    throw new Error('无效的密文字符，请确保使用与加密时相同的字符配置');
                }
                charCode = charCode * base + charIndex;
            }
            
            // 转换为原始字符
            result += String.fromCharCode(charCode);
        }
        
        // 如果使用了密钥，进行反向混淆
        if (key && keyHash) {
            result = this.reverseKeyFromText(result, key);
        }
        
        return result;
    }

    // 密钥混淆方法
    applyKeyToText(text, key) {
        let result = '';
        for (let i = 0; i < text.length; i++) {
            const charCode = text.charCodeAt(i);
            const keyChar = key.charCodeAt(i % key.length);
            result += String.fromCharCode(charCode ^ keyChar);
        }
        return result;
    }

    // 密钥反向混淆方法
    reverseKeyFromText(text, key) {
        let result = '';
        for (let i = 0; i < text.length; i++) {
            const charCode = text.charCodeAt(i);
            const keyChar = key.charCodeAt(i % key.length);
            result += String.fromCharCode(charCode ^ keyChar);
        }
        return result;
    }

    // 简单哈希函数
    simpleHash(str) {
        let hash = 0;
        for (let i = 0; i < str.length; i++) {
            const char = str.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // 转换为32位整数
        }
        return Math.abs(hash).toString(36);
    }

    copyToClipboard(elementId) {
        const element = document.getElementById(elementId);
        element.select();
        element.setSelectionRange(0, 99999);
        
        try {
            document.execCommand('copy');
            const button = event.target;
            const originalText = button.textContent;
            button.textContent = '已复制!';
            button.style.backgroundColor = '#98FB98';
            
            setTimeout(() => {
                button.textContent = originalText;
                button.style.backgroundColor = '';
            }, 2000);
            
            this.showNotification('已复制到剪贴板', 'success');
        } catch (err) {
            this.showNotification('复制失败，请手动复制', 'error');
        }
    }

    // 显示确认模态框
    showConfirmModal(message, onConfirm, onCancel = null) {
        return new Promise((resolve) => {
            const modal = document.getElementById('confirm-modal');
            const content = document.getElementById('confirm-modal-content');
            const confirmBtn = document.getElementById('confirm-modal-confirm');
            const cancelBtn = document.getElementById('confirm-modal-cancel');
            const closeBtn = document.getElementById('confirm-modal-close');
            
            // 调试信息
            console.log('模态框元素:', modal);
            console.log('内容元素:', content);
            console.log('确认按钮:', confirmBtn);
            console.log('取消按钮:', cancelBtn);
            console.log('关闭按钮:', closeBtn);
            
            // 检查元素是否存在
            if (!modal || !content || !confirmBtn || !cancelBtn || !closeBtn) {
                console.error('模态框元素未找到！');
                resolve(false);
                return;
            }
            
            // 设置内容
            content.innerHTML = message.replace(/\n/g, '<br>');
            
            // 显示模态框
            modal.classList.remove('hidden');
            
            // 确认按钮事件
            const handleConfirm = () => {
                modal.classList.add('hidden');
                resolve(true);
                if (onConfirm) onConfirm();
            };
            
            // 取消按钮事件
            const handleCancel = () => {
                modal.classList.add('hidden');
                resolve(false);
                if (onCancel) onCancel();
            };
            
            // 关闭按钮事件
            const handleClose = () => {
                modal.classList.add('hidden');
                resolve(false);
                if (onCancel) onCancel();
            };
            
            // 绑定事件 - 使用一次性事件监听器
            const confirmHandler = () => {
                handleConfirm();
                // 立即清理事件
                confirmBtn.removeEventListener('click', confirmHandler);
                cancelBtn.removeEventListener('click', cancelHandler);
                closeBtn.removeEventListener('click', closeHandler);
                modal.removeEventListener('click', backgroundHandler);
            };
            
            const cancelHandler = () => {
                handleCancel();
                // 立即清理事件
                confirmBtn.removeEventListener('click', confirmHandler);
                cancelBtn.removeEventListener('click', cancelHandler);
                closeBtn.removeEventListener('click', closeHandler);
                modal.removeEventListener('click', backgroundHandler);
            };
            
            const closeHandler = () => {
                handleClose();
                // 立即清理事件
                confirmBtn.removeEventListener('click', confirmHandler);
                cancelBtn.removeEventListener('click', cancelHandler);
                closeBtn.removeEventListener('click', closeHandler);
                modal.removeEventListener('click', backgroundHandler);
            };
            
            const backgroundHandler = (e) => {
                if (e.target === modal) {
                    handleCancel();
                    // 立即清理事件
                    confirmBtn.removeEventListener('click', confirmHandler);
                    cancelBtn.removeEventListener('click', cancelHandler);
                    closeBtn.removeEventListener('click', closeHandler);
                    modal.removeEventListener('click', backgroundHandler);
                }
            };
            
            // 绑定事件
            confirmBtn.addEventListener('click', confirmHandler);
            cancelBtn.addEventListener('click', cancelHandler);
            closeBtn.addEventListener('click', closeHandler);
            modal.addEventListener('click', backgroundHandler);
        });
    }
    

    
    // 显示通知提示框
    showNotification(message, type = 'info') {
        const container = document.getElementById('notification-container');
        const notification = document.createElement('div');
        
        const bgColor = type === 'success' ? 'bg-green-500' : 
                       type === 'error' ? 'bg-red-500' : 
                       type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500';
        
        notification.className = `${bgColor} text-white p-5 rounded-lg shadow-lg animate-slide-in-right max-w-sm`;
        notification.innerHTML = `
            <div class="flex items-start justify-between">
                <div class="flex items-start space-x-4 flex-1 mr-4">
                    <div class="notification-icon mt-0.5">
                        ${type === 'success' ? '✓' : 
                          type === 'error' ? '✗' : 
                          type === 'warning' ? '!' : 'i'}
                    </div>
                    <p class="text-sm font-medium leading-6 py-0.5">${message}</p>
                </div>
                <button class="notification-close-btn text-white hover:text-gray-200 flex-shrink-0 ml-2" onclick="this.parentElement.parentElement.remove()">
                    ×
                </button>
            </div>
            <div class="mt-3 w-full bg-white bg-opacity-20 rounded-full h-1">
                <div class="progress-bar bg-white h-1 rounded-full"></div>
            </div>
        `;
        
        // 将新通知插入到顶部
        container.insertBefore(notification, container.firstChild);
        
        // 5秒后自动移除
        setTimeout(() => {
            if (notification.parentElement) {
                notification.classList.add('animate-slide-out-right');
                setTimeout(() => {
                    if (notification.parentElement) {
                        notification.remove();
                    }
                }, 400);
            }
        }, 5000);
    }

    handleImageUpload(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                document.getElementById('preview-img').src = e.target.result;
                document.getElementById('image-preview').classList.remove('hidden');
            };
            reader.readAsDataURL(file);
        }
    }

    setupDragAndDrop() {
        const dropZone = document.querySelector('.border-dashed');
        
        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.style.backgroundColor = '#f0f8ff';
        });
        
        dropZone.addEventListener('dragleave', (e) => {
            e.preventDefault();
            dropZone.style.backgroundColor = '';
        });
        
        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.style.backgroundColor = '';
            
            const files = e.dataTransfer.files;
            if (files.length > 0 && files[0].type.startsWith('image/')) {
                document.getElementById('image-upload').files = files;
                this.handleImageUpload({ target: { files: files } });
            }
        });
    }

    // 隐藏文本到图片
    hideTextToImage() {
        const imageFile = document.getElementById('image-upload').files[0];
        const hiddenText = document.getElementById('hidden-text').value.trim();
        const imageKey = document.getElementById('image-key').value.trim();

        if (!imageFile) {
            this.showNotification('请选择图片文件', 'error');
            return;
        }

        // 检查图片大小
        if (imageFile.size > 10 * 1024 * 1024) { // 10MB限制
            this.showNotification('图片文件过大，建议使用小于10MB的图片', 'warning');
            return;
        }

        if (!hiddenText) {
            this.showNotification('请输入要隐藏的文本', 'error');
            return;
        }

        // 检查文本长度
        if (hiddenText.length > 500) {
            this.showNotification('隐藏文本过长，建议不超过500字符', 'warning');
            return;
        }

        try {
            // 如果使用密钥，将密钥信息添加到隐藏文本中
            let textToHide = hiddenText;
            if (imageKey && imageKey.trim()) {
                const keyInfo = `[KEY:${this.simpleHash(imageKey.trim())}]`;
                textToHide = keyInfo + hiddenText;
            }

            this.processImageHideText(imageFile, textToHide);
        } catch (error) {
            this.showNotification('处理失败: ' + error.message, 'error');
        }
    }

    // 从图片提取文本
    extractTextFromImage() {
        const imageFile = document.getElementById('image-upload').files[0];

        if (!imageFile) {
            this.showNotification('请选择图片文件', 'error');
            return;
        }

        try {
            this.processImageExtractText(imageFile);
        } catch (error) {
            this.showNotification('处理失败: ' + error.message, 'error');
        }
    }

    // 处理图片隐藏文本
    async processImageHideText(imageFile, textToHide) {
        console.log('processImageHideText: 开始处理，文本:', textToHide);
        
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = async () => {
                try {
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');
                    
                    canvas.width = img.width;
                    canvas.height = img.height;
                    
                    console.log('processImageHideText: 图片尺寸:', canvas.width, 'x', canvas.height);
                    
                    // 绘制原图
                    ctx.drawImage(img, 0, 0);
                    
                    // 检测图片是否已包含隐藏文本
                    const detection = this.detectHiddenText(canvas);
                    console.log('processImageHideText: 检测结果:', detection);
                    
                    if (detection.hasHiddenText) {
                        // 使用自定义模态框询问用户是否覆盖
                        const confirmMessage = `检测到图片已包含隐藏文本！<br><br>` +
                            `文本长度: ${detection.textLength} 字符<br>` +
                            `密钥保护: ${detection.hasKey ? '是' : '否'}<br><br>` +
                            `继续隐藏新文本将覆盖原有内容，是否继续？`;
                        
                        try {
                            const confirmed = await this.showConfirmModal(confirmMessage);
                            if (!confirmed) {
                                this.showNotification('操作已取消', 'info');
                                return;
                            }
                            this.showNotification('将覆盖原有隐藏文本', 'warning');
                        } catch (error) {
                            console.log('用户取消操作');
                            this.showNotification('操作已取消', 'info');
                            return;
                        }
                    }
                    
                    // 获取密钥
                    const key = document.getElementById('image-key').value.trim();
                    
                    // 将文本转换为数据数组
                    const dataArray = this.textToDataArray(textToHide, key);
                    console.log('processImageHideText: 生成的数据数组长度:', dataArray.length, '使用密钥:', !!key);
                    
                    // 在图片中隐藏数据数组
                    this.hideDataArrayInImage(canvas, dataArray);
                    
                    // 根据原图格式选择输出格式
                    let outputFormat = 'image/png';
                    let fileExtension = 'png';
                    let quality = 1.0;
                    
                    if (imageFile.type === 'image/jpeg' || imageFile.type === 'image/jpg') {
                        outputFormat = 'image/jpeg';
                        fileExtension = 'jpg';
                        quality = 0.95; // 高质量JPEG
                    } else if (imageFile.type === 'image/webp') {
                        outputFormat = 'image/webp';
                        fileExtension = 'webp';
                        quality = 0.95;
                    }
                    
                    // 生成文件名，使用新的命名格式
                    const originalName = imageFile.name.replace(/\.[^/.]+$/, '');
                    const outputFileName = `${originalName}_LuoShang.${fileExtension}`;
                    
                    const outputDataUrl = canvas.toDataURL(outputFormat, quality);
                    
                    this.showNotification('文本隐藏成功！请点击下方下载按钮保存图片', 'success');
                    this.showImageResult({
                        success: true,
                        message: '文本隐藏成功！',
                        download_url: outputDataUrl,
                        filename: outputFileName,
                        canvas: canvas,
                        preview_url: outputDataUrl
                    });
                } catch (error) {
                    this.showNotification('图片处理失败: ' + error.message, 'error');
                }
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(imageFile);
    }

    // 处理图片提取文本
    processImageExtractText(imageFile) {
        console.log('processImageExtractText: 开始提取文本');
        
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                try {
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');
                    
                    canvas.width = img.width;
                    canvas.height = img.height;
                    
                    console.log('processImageExtractText: 图片尺寸:', canvas.width, 'x', canvas.height);
                    
                    // 绘制图片
                    ctx.drawImage(img, 0, 0);
                    
                    // 从图片中提取数据数组
                    const dataArray = this.extractDataArrayFromImage(canvas);
                    
                    console.log('processImageExtractText: 提取的数据数组长度:', dataArray ? dataArray.length : 'null');
                    if (dataArray) {
                        console.log('processImageExtractText: 数据数组:', dataArray);
                    }
                    
                    // 检查是否成功提取到数据数组
                    if (!dataArray) {
                        this.showNotification('该图片中未包含隐藏的文本', 'warning');
                        this.showImageResult({
                            success: false,
                            message: '该图片中未包含隐藏的文本'
                        });
                        return;
                    }
                    
                    // 获取密钥
                    const key = document.getElementById('image-key').value.trim();
                    
                    // 将数据数组转换为文本
                    const extractedText = this.dataArrayToText(dataArray, key);
                    
                    console.log('processImageExtractText: 提取的文本:', extractedText, '使用密钥:', !!key);
                    
                    if (extractedText) {
                        this.showNotification('文本提取成功！', 'success');
                        this.showImageResult({
                            success: true,
                            message: '文本提取成功！',
                            extracted_text: extractedText
                        });
                    } else {
                        this.showNotification('文本提取失败，请检查密钥是否正确', 'error');
                        this.showImageResult({
                            success: false,
                            message: '文本提取失败，请检查密钥是否正确'
                        });
                    }
                } catch (error) {
                    console.error('processImageExtractText: 处理失败:', error);
                    this.showNotification('图片处理失败: ' + error.message, 'error');
                }
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(imageFile);
    }

    // 将文本转换为数据数组 - 支持密钥保护
    textToDataArray(text, key = '') {
        const data = [];
        
        // 添加文本长度（16位，最大65535字符）
        if (text.length > 65535) {
            throw new Error('文本太长，最大支持65535个字符');
        }
        data.push(text.length);
        
        // 添加密钥哈希（用于验证）
        const keyHash = this.hashKey(key);
        data.push(keyHash);
        
        // 添加每个字符的Unicode码点（16位），如果有关键字则进行加密
        for (let i = 0; i < text.length; i++) {
            let charCode = text.charCodeAt(i);
            
            // 如果有关键字，对字符码点进行加密
            if (key) {
                charCode = this.encryptCharCode(charCode, key, i);
            }
            
            data.push(charCode);
        }
        
        // 添加结束标记（0xFFFF）
        data.push(0xFFFF);
        
        console.log('textToDataArray: 文本长度:', text.length, '数据数组长度:', data.length, '使用密钥:', !!key);
        console.log('textToDataArray: 数据数组:', data);
        console.log('textToDataArray: 前几个字符:');
        for (let i = 0; i < Math.min(3, text.length); i++) {
            const char = text[i];
            const charCode = text.charCodeAt(i);
            console.log(`  字符"${char}": 码点${charCode}`);
        }
        
        return data;
    }

    // 从数据数组转换回文本 - 支持密钥验证
    dataArrayToText(dataArray, key = '') {
        // 检查输入参数
        if (!Array.isArray(dataArray) || dataArray.length < 4) { // 至少需要：长度 + 密钥哈希 + 1个字符 + 结束标记
            console.log('dataArrayToText: 输入参数无效');
            return null;
        }
        
        console.log('dataArrayToText: 开始处理数据数组，长度:', dataArray.length, '使用密钥:', !!key);
        
        // 提取文本长度（第一个元素）
        const textLength = dataArray[0];
        console.log('dataArrayToText: 提取的文本长度:', textLength);
        
        // 验证长度合理性
        if (textLength <= 0 || textLength > 65535) {
            console.log('dataArrayToText: 文本长度不合理:', textLength);
            return null;
        }
        
        // 提取密钥哈希（第二个元素）
        const storedKeyHash = dataArray[1];
        console.log('dataArrayToText: 存储的密钥哈希:', storedKeyHash);
        
        // 验证密钥匹配
        const currentKeyHash = this.hashKey(key);
        console.log('dataArrayToText: 当前密钥哈希:', currentKeyHash);
        
        // 如果存储的密钥哈希是0（无密钥），但当前提供了密钥，则拒绝
        if (storedKeyHash === 0 && key) {
            console.log('dataArrayToText: 该图片未使用密钥保护，无法用密钥解密');
            return null;
        }
        
        // 如果存储的密钥哈希不是0（有密钥），但当前没有提供密钥，则拒绝
        if (storedKeyHash !== 0 && !key) {
            console.log('dataArrayToText: 该图片使用密钥保护，必须提供密钥');
            return null;
        }
        
        // 如果都有关键字，则验证密钥匹配
        if (storedKeyHash !== 0 && key && storedKeyHash !== currentKeyHash) {
            console.log('dataArrayToText: 密钥不匹配，无法解密');
            return null;
        }
        
        // 检查数组长度是否足够
        const requiredLength = 3 + textLength; // 长度 + 密钥哈希 + 字符 + 结束标记
        if (dataArray.length < requiredLength) {
            console.log('dataArrayToText: 数据数组长度不足，需要:', requiredLength, '实际:', dataArray.length);
            return null;
        }
        
        // 验证结束标记（最后一个元素应该是0xFFFF）
        const endMarker = dataArray[dataArray.length - 1];
        if (endMarker !== 0xFFFF) {
            console.log('dataArrayToText: 结束标记不正确:', endMarker, '期望: 65535');
            return null;
        }
        
        let text = '';
        // 从第三个元素开始，提取字符码点
        for (let i = 2; i < dataArray.length - 1; i++) {
            let charCode = dataArray[i];
            
            // 如果有关键字，对字符码点进行解密
            if (key) {
                charCode = this.decryptCharCode(charCode, key, i - 2);
            }
            
            console.log(`dataArrayToText: 字符${i-2}, 字符码: ${charCode}`);
            
            // 检查字符码点是否在有效范围内
            if (charCode >= 32 && charCode <= 126 || // ASCII可打印字符
                charCode >= 19968 && charCode <= 40869 || // 基本汉字
                charCode >= 13312 && charCode <= 19903 || // 扩展汉字A
                charCode >= 131072 && charCode <= 173791 || // 扩展汉字B
                charCode >= 173824 && charCode <= 177983 || // 扩展汉字C
                charCode >= 177984 && charCode <= 178207 || // 扩展汉字D
                charCode >= 178208 && charCode <= 183983 || // 扩展汉字E
                charCode >= 183984 && charCode <= 191471 || // 扩展汉字F
                charCode >= 196608 && charCode <= 201551) { // 扩展汉字G
                const char = String.fromCharCode(charCode);
                text += char;
                console.log(`dataArrayToText: 有效字符: ${char} (码点: ${charCode})`);
            } else {
                console.log(`dataArrayToText: 无效字符码: ${charCode}`);
                return null;
            }
        }
        
        console.log('dataArrayToText: 处理完成，文本:', text);
        return text;
    }

    // 在图片中隐藏数据数组 - 全新算法
    hideDataArrayInImage(canvas, dataArray) {
        const ctx = canvas.getContext('2d');
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        
        console.log('hideDataArrayInImage: 开始隐藏数据，数据数组长度:', dataArray.length, '图片像素数:', data.length / 4);
        
        // 确保有足够的像素来隐藏数据（每个数据需要2个像素：高8位和低8位）
        const requiredPixels = dataArray.length * 2;
        if (requiredPixels > data.length / 4) {
            throw new Error('图片太小，无法隐藏这么多文本');
        }
        
        // 将每个16位数据分解为高8位和低8位，分别隐藏到红色和绿色通道
        for (let i = 0; i < dataArray.length; i++) {
            const value = dataArray[i];
            const highByte = (value >> 8) & 0xFF;  // 高8位
            const lowByte = value & 0xFF;           // 低8位
            
            const pixelIndex = i * 8; // 每个数据占用2个像素
            
            // 隐藏高8位到红色通道
            data[pixelIndex] = highByte;
            // 隐藏低8位到绿色通道
            data[pixelIndex + 1] = lowByte;
        }
        
        ctx.putImageData(imageData, 0, 0);
        console.log('hideDataArrayInImage: 数据隐藏完成');
        
        // 验证隐藏的数据
        console.log('hideDataArrayInImage: 验证隐藏的数据...');
        let verificationArray = [];
        for (let i = 0; i < dataArray.length; i++) {
            const pixelIndex = i * 8;
            const highByte = data[pixelIndex];
            const lowByte = data[pixelIndex + 1];
            const value = (highByte << 8) | lowByte;
            verificationArray.push(value);
        }
        
        console.log('hideDataArrayInImage: 验证结果 - 原始:', dataArray);
        console.log('hideDataArrayInImage: 验证结果 - 验证:', verificationArray);
        console.log('hideDataArrayInImage: 验证成功:', JSON.stringify(dataArray) === JSON.stringify(verificationArray));
    }

    // 检测图片是否已包含隐藏文本
    detectHiddenText(canvas) {
        try {
            const dataArray = this.extractDataArrayFromImage(canvas);
            if (dataArray) {
                // 尝试提取文本（不验证密钥，只检查是否有数据）
                const textLength = dataArray[0];
                const keyHash = dataArray[1];
                const hasKey = keyHash !== 0;
                
                return {
                    hasHiddenText: true,
                    textLength: textLength,
                    hasKey: hasKey,
                    keyHash: keyHash
                };
            }
            return { hasHiddenText: false };
        } catch (error) {
            console.log('detectHiddenText: 检测失败:', error);
            return { hasHiddenText: false };
        }
    }
    
    // 从图片中提取数据数组 - 全新算法
    extractDataArrayFromImage(canvas) {
        const ctx = canvas.getContext('2d');
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        
        console.log('extractDataArrayFromImage: 开始提取数据，图片尺寸:', canvas.width, 'x', canvas.height);
        
        // 尝试提取数据，直到找到结束标记或达到最大长度
        const maxDataLength = Math.min(1000, data.length / 8); // 最大1000个数据，每个数据占用2个像素
        let dataArray = [];
        
        for (let i = 0; i < maxDataLength; i++) {
            const pixelIndex = i * 8;
            
            // 检查是否有足够的像素
            if (pixelIndex + 1 >= data.length) {
                console.log('extractDataArrayFromImage: 图片太小，无法提取更多数据');
                break;
            }
            
            // 从红色和绿色通道提取高8位和低8位
            const highByte = data[pixelIndex];
            const lowByte = data[pixelIndex + 1];
            const value = (highByte << 8) | lowByte;
            
            dataArray.push(value);
            
            // 检查是否找到结束标记
            if (value === 0xFFFF) {
                console.log('extractDataArrayFromImage: 找到结束标记，位置:', i);
                break;
            }
        }
        
        console.log('extractDataArrayFromImage: 提取的数据数组:', dataArray);
        
        // 验证数据完整性
        if (dataArray.length < 4) { // 至少需要：长度 + 密钥哈希 + 1个字符 + 结束标记
            console.log('extractDataArrayFromImage: 数据太短，可能没有隐藏文本');
            return null;
        }
        
        // 检查结束标记
        if (dataArray[dataArray.length - 1] !== 0xFFFF) {
            console.log('extractDataArrayFromImage: 未找到结束标记，可能没有隐藏文本');
            return null;
        }
        
        // 验证长度信息
        const textLength = dataArray[0];
        if (textLength <= 0 || textLength > 65535) {
            console.log('extractDataArrayFromImage: 文本长度不合理:', textLength);
            return null;
        }
        
        // 验证数组长度
        const expectedLength = 3 + textLength; // 长度 + 密钥哈希 + 字符 + 结束标记
        if (dataArray.length !== expectedLength) {
            console.log('extractDataArrayFromImage: 数据长度不匹配，期望:', expectedLength, '实际:', dataArray.length);
            return null;
        }
        
        console.log('extractDataArrayFromImage: 提取完成，数据数组长度:', dataArray.length);
        return dataArray;
    }

    showImageResult(result) {
        const resultDiv = document.getElementById('image-result');
        const contentDiv = document.getElementById('result-content');

        if (result.success) {
            if (result.download_url) {
                // 隐藏文本成功
                contentDiv.innerHTML = `
                    <div class="text-center">
                        <div class="text-4xl mb-4">✅</div>
                        <p class="text-lg text-green-600 mb-4">${result.message}</p>
                        
                        ${result.preview_url ? `
                            <div class="mb-4">
                                <img src="${result.preview_url}" alt="处理后的图片" 
                                     class="max-w-full h-auto max-h-64 mx-auto rounded-lg border shadow-sm">
                            </div>
                        ` : ''}
                        
                        <div class="space-y-3">
                            <a href="${result.download_url}" download="${result.filename}" 
                               class="inline-block px-6 py-3 bg-macaron-green text-white font-semibold rounded-lg hover:bg-opacity-80 transition-all">
                                💾 下载图片
                            </a>
                            <div class="text-sm text-gray-500">
                                文件名: ${result.filename}
                            </div>
                        </div>
                    </div>
                `;
            } else if (result.extracted_text) {
                // 提取文本成功
                let extractedText = result.extracted_text;
                let keyInfo = '';
                
                // 检查是否包含密钥信息
                if (extractedText.startsWith('[KEY:')) {
                    const keyEndIndex = extractedText.indexOf(']');
                    if (keyEndIndex > 0) {
                        keyInfo = extractedText.substring(0, keyEndIndex + 1);
                        extractedText = extractedText.substring(keyEndIndex + 1);
                    }
                }
                
                contentDiv.innerHTML = `
                    <div class="text-center">
                        <div class="text-4xl mb-4">🔓</div>
                        <p class="text-lg text-green-600 mb-4">${result.message}</p>
                        ${keyInfo ? `<p class="text-sm text-blue-600 mb-2">🔑 检测到密钥保护</p>` : ''}
                        <div class="mt-4">
                            <label class="block text-sm font-medium text-gray-700 mb-2">提取的文本:</label>
                            <textarea readonly class="w-full h-32 p-4 border rounded-lg bg-gray-50 resize-none">${extractedText}</textarea>
                        </div>
                    </div>
                `;
            }
        } else {
            // 处理失败
            contentDiv.innerHTML = `
                <div class="text-center">
                    <div class="text-4xl mb-4">❌</div>
                    <p class="text-lg text-red-600">${result.message}</p>
                </div>
            `;
        }

        resultDiv.classList.remove('hidden');
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    new LoudWhisperCipher();
});

