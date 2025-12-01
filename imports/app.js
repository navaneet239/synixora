document.addEventListener('DOMContentLoaded', () => {
    // Start Menu functionality
    const startButton = document.getElementById('start-button');
    const startMenu = document.getElementById('start-menu');
    const toolSearch = document.getElementById('tool-search');
    const toolListContainer = startMenu.querySelector('.tool-list-container');

    const tools = [
        { icon: '🔄', name: 'Base64 En/De', id: 'base64', url: './tools/base64.html' },
        { icon: '🧮', name: 'Calculator', id: 'calculator', url: './tools/calculator.html' },
        { icon: '💬', name: 'Chatroom', id: 'chatroom', url: 'https://fluffychat.im/web/' },
        { icon: '🤖', name: 'Copilot', id: 'copilot', url: 'https://www.bing.com/copilotsearch?q=' },
        { icon: '📑', name: 'DocsBrain.ai', id: 'ai-summarizer', url: 'https://docsbrainai.com/dashboard' },
        { icon: '💻', name: 'HTML-CSS-JS Min/Bty', id: 'min-bty', url: './tools/min-bty.html' },
        { icon: '🪄', name: 'IMG Upscaler', id: 'img-upscaler', url: 'https://www.waifu2x.net/' },
        { icon: '📤', name: 'IntraShare', id: 'fileshare', url: 'https://intrashare.abhilaksharora.com/' },      
        { icon: '😂', name: 'Meme Gen', id: 'meme-gen', url: './tools/meme-gen.html' },
        { icon: '🏬', name: 'Marketplace', id: 'marketplace', url: './tools/marketplace.html' },
        { icon: '📝', name: 'Notepad', id: 'notepad', url: 'https://www.memonotepad.com/' },
        { icon: '📱', name: 'Mockup Gen', id: 'mockup-gen', url: 'https://shots.so/' },
        { icon: 'OCR', name: 'OCR', id: 'ocr', url: './tools/ocr.html' },
        { icon: '📄', name: 'PDF viewer', id: 'pdf-viewer', url: 'https://interrzap.github.io/rgos-pdf-viewer/web/viewer.html' },
        { icon: '🌐', name: 'Translate', id: 'translate', url: 'https://ripenos.web.app/WinRipen/Apps%20-%20(Testing)/translate-widget/translate-widget/index.html' },
        { icon: '🖼️', name: 'Photopea', id: 'photopea', url: 'https://www.photopea.com/' },
        { icon: '📷', name: 'QRCode Gen', id: 'qrcode-gen', url: './tools/qrcode-gen.html' },
        { icon: '📧', name: 'Temp Mail', id: 'temp-mail', url: 'https://tempmail.so/' },
        { icon: '🔗', name: 'URL shortner', id: 'url-shortner', url: './tools/url-shortner.html' },
        { icon: '🧑‍💻', name: 'VS Code', id: 'vscode', url: 'https://npmjs1s.com/' },
        { icon: '🎨', name: 'whiteboard', id: 'advance-paint', url: 'https://interrzap.github.io/paint/' },
        { icon: '🎬', name: 'YT Thumbnail DL/Gen', id: 'yt-thumbnail', url: './tools/yt-thumbnail.html' }
    ];

    function renderTools(filter = '') {
        toolListContainer.innerHTML = '';
        const filteredTools = tools.filter(tool =>
            tool.name.toLowerCase().includes(filter.toLowerCase())
        );

        const disableTruncation = filteredTools.length <= 3;

        filteredTools.forEach(tool => {
            const toolItem = document.createElement('div');
            toolItem.classList.add('tool-item');

            let displayName = tool.name;
            if (!disableTruncation && tool.name.length > 8) {
                displayName = tool.name.substring(0, 8) + '...';
            }

            toolItem.innerHTML = `
                <div class="desktop-item" onclick="
                    const activeWindow = document.getElementById('${tool.id}');
                    activeWindow.classList.add('active');
                    document.getElementById('start-menu').classList.remove('active');
                ">
                    <div class="desktop-item-icon">
                        <div class="desktop-item-img">${tool.icon}</div>
                        <div class="desktop-item-name">${displayName}</div>
                    </div>
                </div>
            `;
            toolListContainer.appendChild(toolItem);
        });
    }

    renderTools();

    const windowedContainer = document.querySelector('.windowed-container');
    if (!windowedContainer) return;

    tools.forEach(tool => {
        const windowEl = document.createElement('div');
        windowEl.classList.add(`window`);
        windowEl.id = tool.id;
        windowEl.dataset.toolId = tool.id;

        windowEl.innerHTML = `
            <div class="window-header">
                <div class="window-controls">
                    <button class="close"></button>
                    <button class="maximize"></button>
                    <button class="minimize"></button>
                </div>
                <span class="window-title">${tool.name}</span>
                <div class="desktop-item-img">${tool.icon}</div>
            </div>
            <div class="window-body">
                <iframe src="${tool.url}" frameborder="0" class="tool-iframe"
                 ${tool.id === 'temp-mail' ? 'style="margin-top: -100px;"' : ''}
                 ${tool.id === 'img-upscaler' ? 'style="margin-top: -15rem;"' : ''}
                 ></iframe>
            </div>
            <div class="resize-handle resize-top"></div>
            <div class="resize-handle resize-bottom"></div>
            <div class="resize-handle resize-left"></div>
            <div class="resize-handle resize-right"></div>
            <div class="resize-handle resize-top-left"></div>
            <div class="resize-handle resize-top-right"></div>
            <div class="resize-handle resize-bottom-left"></div>
            <div class="resize-handle resize-bottom-right"></div>
        `;

        windowedContainer.appendChild(windowEl);

        // Add event listeners for window controls
        const closeButton = windowEl.querySelector('.close');
        closeButton.addEventListener('click', () => {
            windowEl.classList.remove('active');
                        windowEl.classList.remove('maximized');
        });

        const minimizeButton = windowEl.querySelector('.minimize');
        minimizeButton.addEventListener('click', () => {
            windowEl.classList.add('minimized');
            windowEl.classList.remove('active');
            createTaskbarIcon(tool.id, tool.name, tool.icon);
        });

        const maximizeButton = windowEl.querySelector('.maximize');
        maximizeButton.addEventListener('click', () => {
            windowEl.classList.toggle('maximized');
        });
    });

    const taskbarWindowsContainer = document.querySelector('.taskbar-windows-container');

    function createTaskbarIcon(toolId, toolName, toolIcon) {
        const taskbarIcon = document.createElement('div');
        taskbarIcon.classList.add('taskbar-item', 'window-taskbar-icon');
        taskbarIcon.id = `taskbar-${toolId}`;
        taskbarIcon.innerHTML = `
            <div class="taskbar-item-icon">
                <div class="taskbar-item-img">${toolIcon}</div>
            </div>
        `;
        taskbarWindowsContainer.appendChild(taskbarIcon);

        taskbarIcon.addEventListener('click', () => {
            const windowToRestore = document.getElementById(toolId);
            windowToRestore.classList.remove('minimized');
            windowToRestore.classList.add('active');
            taskbarIcon.remove();
        });
    }

    // Draggable window functionality
    function makeWindowDraggable(windowElement) {
        const windowHeader = windowElement.querySelector('.window-header');
        let offsetX, offsetY;
        let isDragging = false;
    
        windowHeader.addEventListener('mousedown', (e) => {
            if (windowElement.classList.contains('maximized')) return; // Prevent dragging when maximized
            isDragging = true;
            offsetX = e.clientX - windowElement.getBoundingClientRect().left;
            offsetY = e.clientY - windowElement.getBoundingClientRect().top;
    
            windowElement.style.transition = 'none'; // Disable transition during drag
            windowElement.style.zIndex = '1000'; // Bring to front
    
            document.addEventListener('mousemove', onMouseMove);
            document.addEventListener('mouseup', onMouseUp);
        });
    
        function onMouseMove(e) {
            if (!isDragging) return;
            windowElement.style.left = `${e.clientX - offsetX}px`;
            windowElement.style.top = `${e.clientY - offsetY}px`;
        }
    
        function onMouseUp() {
            isDragging = false;
            windowElement.style.transition = ''; // Re-enable transition
            windowElement.style.zIndex = ''; // Reset z-index
            document.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseup', onMouseUp);
        }
    }
    
    // Resizable window functionality
    function makeWindowResizable(windowElement) {
        const resizeHandles = windowElement.querySelectorAll('.resize-handle');
        let isResizing = false;
        let startX, startY, startWidth, startHeight, startLeft, startTop;
        let currentHandle;
    
        resizeHandles.forEach(handle => {
            handle.addEventListener('mousedown', (e) => {
                e.stopPropagation(); // Prevent dragging the window when resizing
                if (windowElement.classList.contains('maximized')) return; // Prevent resizing when maximized
                isResizing = true;
                currentHandle = handle;
    
                startX = e.clientX;
                startY = e.clientY;
                startWidth = windowElement.offsetWidth;
                startHeight = windowElement.offsetHeight;
                startLeft = windowElement.offsetLeft;
                startTop = windowElement.offsetTop;
    
                windowElement.style.transition = 'none'; // Disable transition during resize
                windowElement.style.zIndex = '1000'; // Bring to front
    
                document.addEventListener('mousemove', onMouseMoveResize);
                document.addEventListener('mouseup', onMouseUpResize);
            });
        });
    
        function onMouseMoveResize(e) {
            if (!isResizing) return;
    
            const dx = e.clientX - startX;
            const dy = e.clientY - startY;
    
            let newWidth = startWidth;
            let newHeight = startHeight;
            let newLeft = startLeft;
            let newTop = startTop;
    
            if (currentHandle.classList.contains('resize-right')) {
                newWidth = startWidth + dx;
            } else if (currentHandle.classList.contains('resize-bottom')) {
                newHeight = startHeight + dy;
            } else if (currentHandle.classList.contains('resize-left')) {
                newWidth = startWidth - dx;
                newLeft = startLeft + dx;
            } else if (currentHandle.classList.contains('resize-top')) {
                newHeight = startHeight - dy;
                newTop = startTop + dy;
            } else if (currentHandle.classList.contains('resize-bottom-right')) {
                newWidth = startWidth + dx;
                newHeight = startHeight + dy;
            } else if (currentHandle.classList.contains('resize-bottom-left')) {
                newWidth = startWidth - dx;
                newLeft = startLeft + dx;
                newHeight = startHeight + dy;
            } else if (currentHandle.classList.contains('resize-top-right')) {
                newWidth = startWidth + dx;
                newHeight = startHeight - dy;
                newTop = startTop + dy;
            } else if (currentHandle.classList.contains('resize-top-left')) {
                newWidth = startWidth - dx;
                newLeft = startLeft + dx;
                newHeight = startHeight - dy;
                newTop = startTop + dy;
            }
    
            // Apply minimum width/height
            newWidth = Math.max(newWidth, 200);
            newHeight = Math.max(newHeight, 150);
    
            // Boundary checks
            if (newLeft < 0) newLeft = 0;
            if (newTop < 0) newTop = 0;
            if (newLeft + newWidth > window.innerWidth) newWidth = window.innerWidth - newLeft;
            if (newTop + newHeight > window.innerHeight - 90) newHeight = window.innerHeight - 90 - newTop; // 90px for taskbar
    
            windowElement.style.width = `${newWidth}px`;
            windowElement.style.height = `${newHeight}px`;
            windowElement.style.left = `${newLeft}px`;
            windowElement.style.top = `${newTop}px`;
        }
    
        function onMouseUpResize() {
            isResizing = false;
            windowElement.style.transition = ''; // Re-enable transition
            windowElement.style.zIndex = ''; // Reset z-index
            document.removeEventListener('mousemove', onMouseMoveResize);
            document.removeEventListener('mouseup', onMouseUpResize);
        }
    }
    
    // Apply draggable functionality to all windows
    windowedContainer.querySelectorAll('.window').forEach(makeWindowDraggable);
    
    // Apply resizable functionality to all windows
    windowedContainer.querySelectorAll('.window').forEach(makeWindowResizable);

    startButton.addEventListener('click', () => {
        startMenu.classList.toggle('active');
    });

    toolSearch.addEventListener('input', (e) => {
        renderTools(e.target.value);
    });

    document.addEventListener('click', (e) => {
        if (!startMenu.contains(e.target) && !startButton.contains(e.target) && startMenu.classList.contains('active')) {
            startMenu.classList.remove('active');
        }
    });

    // Real-time clock functionality
    const timeElement = document.getElementById('time');

    function updateTime() {
        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        const formattedHours = hours % 12 === 0 ? 12 : hours % 12;
        const formattedMinutes = minutes < 10 ? '0' + minutes : minutes;

        const day = now.getDate();
        const month = now.getMonth() + 1; // Months are 0-indexed
        const year = now.getFullYear().toString().slice(-2); // Get last two digits of year

        const formattedDate = `${day < 10 ? '0' + day : day}-${month < 10 ? '0' + month : month}-${year}`;

        timeElement.textContent = `${formattedHours}:${formattedMinutes} ${ampm} • ${formattedDate}`;
    }

    updateTime();
    setInterval(updateTime, 60000); // Update every minute (60000 milliseconds)
});