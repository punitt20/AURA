// Wait for DOM to fully load
document.addEventListener('DOMContentLoaded', function() {
    // Particles.js removed

    // Add loading animation
    const body = document.body;
    body.classList.add('loading');
    
    // Remove loading animation after page loads
    window.addEventListener('load', function() {
        setTimeout(function() {
            body.classList.remove('loading');
            body.classList.add('loaded');
        }, 1000);
    });
    
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    hamburger.classList.remove('active');
                }
            }
        });
    });
    
    // Chat functionality for demo
    const chatMessages = document.getElementById('chat-messages');
    const userInput = document.getElementById('user-input');
    const sendButton = document.getElementById('send-button');
    const micButton = document.getElementById('mic-button');
    const webcamButton = document.getElementById('webcam-button');
    
    // Sample responses for demo
    const sampleResponses = [
        "I'm here to help make technology accessible for everyone!",
        "I can understand voice, text, and sign language to assist you.",
        "How else can I help you today?",
        "I'm designed to bridge accessibility gaps with AI technology.",
        "I can help with various tasks. What would you like assistance with?"
    ];
    
    // Function to add a message to the chat
    function addMessage(message, isUser = false) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message');
        messageDiv.classList.add(isUser ? 'user-message' : 'ai-message');
        
        if (!isUser) {
            // Add typing animation for AI messages
            const typingIndicator = document.createElement('div');
            typingIndicator.classList.add('typing-indicator');
            for (let i = 0; i < 3; i++) {
                const dot = document.createElement('span');
                typingIndicator.appendChild(dot);
            }
            chatMessages.appendChild(typingIndicator);
            chatMessages.scrollTop = chatMessages.scrollHeight;
            
            // Simulate typing and then show message
            setTimeout(() => {
                chatMessages.removeChild(typingIndicator);
                const messagePara = document.createElement('p');
                messagePara.textContent = message;
                messageDiv.appendChild(messagePara);
                chatMessages.appendChild(messageDiv);
                messageDiv.classList.add('appear');
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }, 1500);
        } else {
            const messagePara = document.createElement('p');
            messagePara.textContent = message;
            messageDiv.appendChild(messagePara);
            chatMessages.appendChild(messageDiv);
            messageDiv.classList.add('appear');
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }
    }
    
    // Function to get a random response
    function getRandomResponse() {
        const randomIndex = Math.floor(Math.random() * sampleResponses.length);
        return sampleResponses[randomIndex];
    }
    
    // Function to handle user input
    function handleUserInput() {
        const message = userInput.value.trim();
        
        if (message !== '') {
            // Add user message to chat
            addMessage(message, true);
            
            // Clear input field
            userInput.value = '';
            
            // Simulate AI thinking with a delay
            setTimeout(() => {
                // Add AI response
                addMessage(getRandomResponse());
            }, 500);
        }
    }
    
    // Event listeners for chat functionality
    if (sendButton) {
        sendButton.addEventListener('click', handleUserInput);
    }
    
    if (userInput) {
        userInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                handleUserInput();
            }
        });
    }
    
    // === ENHANCED VOICE COMMAND PREVIEW ===
    // Array of demo voice commands for preview
    const demoVoiceCommands = [
        "Open Settings",
        "Read Message", 
        "Call Help",
        "Switch to Dark Mode",
        "Exit"
    ];
    
    // Function to get random voice command
    function getRandomVoiceCommand() {
        const randomIndex = Math.floor(Math.random() * demoVoiceCommands.length);
        return demoVoiceCommands[randomIndex];
    }
    
    // Enhanced microphone button functionality with voice command preview
    if (micButton) {
        micButton.addEventListener('click', function() {
            const isRecording = micButton.classList.toggle('recording');
            
            if (isRecording) {
                // Add visual feedback - glow effect
                micButton.classList.add('active');
                addMessage("Voice input activated. Please speak now...", true);
                
                // Simulate voice processing with random command detection
                setTimeout(() => {
                    const detectedCommand = getRandomVoiceCommand();
                    
                    // Display detected command in chat
                    addMessage(`Voice Command: ${detectedCommand}`, true);
                    
                    // Speak back confirmation using speechSynthesis
                    try {
                        const confirmationText = `You said ${detectedCommand}`;
                        const utterance = new SpeechSynthesisUtterance(confirmationText);
                        utterance.rate = 0.9;
                        utterance.pitch = 1.0;
                        speechSynthesis.speak(utterance);
                    } catch (err) {
                        console.log('Speech synthesis not available');
                    }
                    
                    // AI response based on command
                    setTimeout(() => {
                        let response = "I've processed your voice command!";
                        switch(detectedCommand) {
                            case "Open Settings":
                                response = "Opening accessibility settings for you.";
                                break;
                            case "Read Message":
                                response = "Reading your latest messages now.";
                                break;
                            case "Call Help":
                                response = "Connecting you to accessibility support.";
                                break;
                            case "Switch to Dark Mode":
                                response = "Switching interface to dark mode.";
                                break;
                            case "Exit":
                                response = "Goodbye! Thank you for using TECH Assistant.";
                                break;
                        }
                        addMessage(response);
                    }, 1000);
                    
                }, 2500);
                
            } else {
                // Remove visual feedback
                micButton.classList.remove('active');
                addMessage("Voice input stopped.");
            }
        });
    }
    
    // Webcam button functionality (dummy for demo)
    if (webcamButton) {
        webcamButton.addEventListener('click', function() {
            addMessage("Sign language recognition activated. Please use sign language now...", true);
            
            // Simulate processing with a delay
            setTimeout(() => {
                addMessage("I recognized your sign language and I'm here to assist you!");
            }, 2000);
        });
    }

    // Speak My Text button
    const speakButton = document.getElementById('speak-button');
    if (speakButton) {
        speakButton.addEventListener('click', function() {
            const text = userInput.value.trim();
            if (!text) return;
            addMessage(text, true);
            const utter = new SpeechSynthesisUtterance(text);
            speechSynthesis.speak(utter);
            userInput.value = '';
        });
    }
    
    // Add scroll animations with advanced effects
    const observerOptions = {
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                entry.target.classList.add('appear');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.feature-card, .impact-card, .timeline-item').forEach((element, index) => {
        element.classList.add('fade-in');
        element.style.animationDelay = `${index * 0.15}s`;
        observer.observe(element);
    });
    
    // Theme toggle functionality with persistence (floating + header)
    const themeToggle = document.createElement('div');
    themeToggle.classList.add('theme-toggle');
    document.body.appendChild(themeToggle);
    const themeToggleHeader = document.getElementById('theme-toggle-header');

    const THEME_KEY = 'preferred-theme';

    function applyTheme(theme) {
        const isLight = theme === 'light';
        document.body.classList.toggle('light-theme', isLight);
        const iconHTML = isLight ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
        themeToggle.innerHTML = iconHTML;
        if (themeToggleHeader) themeToggleHeader.innerHTML = iconHTML;
    }

    // Initialize from localStorage or prefers-color-scheme
    const storedTheme = localStorage.getItem(THEME_KEY);
    if (storedTheme === 'light' || storedTheme === 'dark') {
        applyTheme(storedTheme);
        } else {
        const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
        applyTheme(prefersLight ? 'light' : 'dark');
    }

    function toggleTheme() {
        const isLight = document.body.classList.contains('light-theme');
        const nextTheme = isLight ? 'dark' : 'light';
        localStorage.setItem(THEME_KEY, nextTheme);
        applyTheme(nextTheme);
    }
    themeToggle.addEventListener('click', toggleTheme);
    if (themeToggleHeader) themeToggleHeader.addEventListener('click', toggleTheme);

    // === ENHANCED ACCESSIBILITY SHORTCUTS ===
    document.addEventListener('keydown', function(e) {
        // Ctrl+Shift+V: Activate voice input (existing)
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'V' || e.key === 'v')) {
            if (micButton) micButton.click();
        }
        
        // NEW: Ctrl+Shift+S: Trigger sign recognition preview
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'S' || e.key === 's')) {
            if (signStartButton) signStartButton.click();
        }
    });

    // Mobile power button simulation (using volume buttons or screen taps)
    let powerButtonPresses = 0;
    let powerButtonTimer = null;
    
    // Reset counter after 3 seconds of inactivity
    function resetPowerButtonCounter() {
        powerButtonPresses = 0;
        if (powerButtonTimer) {
            clearTimeout(powerButtonTimer);
            powerButtonTimer = null;
        }
    }
    
    // Simulate power button with volume keys or screen taps on mobile
    document.addEventListener('keydown', function(e) {
        // Volume up/down keys can simulate power button on mobile
        if (e.key === 'AudioVolumeUp' || e.key === 'AudioVolumeDown' || e.keyCode === 175 || e.keyCode === 174) {
            e.preventDefault();
            powerButtonPresses++;
            
            // Clear existing timer
            if (powerButtonTimer) {
                clearTimeout(powerButtonTimer);
            }
            
            // Set new timer to reset counter
            powerButtonTimer = setTimeout(resetPowerButtonCounter, 3000);
            
            // Check if 4 presses reached
            if (powerButtonPresses >= 4) {
                if (micButton) {
                    micButton.click();
                    addMessage("Voice mode activated via power button shortcut!", true);
                }
                resetPowerButtonCounter();
            }
        }
    });
    
    // Alternative: Triple tap on screen for mobile devices
    let tapCount = 0;
    let tapTimer = null;
    
    document.addEventListener('touchend', function(e) {
        // Only on mobile devices
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        if (!isMobile) return;
        
        tapCount++;
        
        if (tapTimer) {
            clearTimeout(tapTimer);
        }
        
        tapTimer = setTimeout(() => {
            if (tapCount >= 4) {
                if (micButton) {
                    micButton.click();
                    addMessage("Voice mode activated via screen taps!", true);
                }
            }
            tapCount = 0;
        }, 2000);
    });

   
    try {
        // Detect if user is on mobile device
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || 
                        window.innerWidth <= 768;
        
        const greetingMessage = isMobile 
            ? 'Welcome to AURA. Press 4 times power button to start voice mode and for blind uder say wakeup AURA command for response.'
            : 'Welcome to AURA. Press Control Shift V to start voice mode and for blind user say wakeup AURA command for response';
            
        const greet = new SpeechSynthesisUtterance(greetingMessage);
        speechSynthesis.speak(greet);
    } catch (err) {
        // ignore if speech synthesis not available
    }

    // Sign recognition placeholder: start/stop webcam with robust error handling
    const signStartButton = document.getElementById('sign-start-button');
    const signStopButton = document.getElementById('sign-stop-button');
    const webcamVideo = document.getElementById('webcam-video');
    // camera dropdown removed

    function showCameraHelp(message) {
        const existing = document.getElementById('camera-help');
        if (existing) existing.remove();
        const help = document.createElement('div');
        help.id = 'camera-help';
        help.style.position = 'fixed';
        help.style.inset = '0';
        help.style.background = 'rgba(0,0,0,0.6)';
        help.style.backdropFilter = 'blur(2px)';
        help.style.display = 'flex';
        help.style.alignItems = 'center';
        help.style.justifyContent = 'center';
        help.style.zIndex = '2000';
        help.innerHTML = `
            <div style="max-width:520px;width:92%;background:#111827;border:1px solid rgba(255,255,255,.1);border-radius:12px;padding:20px;color:#fff;font-family:Poppins,sans-serif;">
                <h3 style="margin:0 0 8px 0;font-size:18px;">Camera permission needed</h3>
                <p style="opacity:.85;margin:0 0 10px 0;">${message || 'Please allow camera access in your browser settings and then retry.'}</p>
                <ol style="opacity:.85;margin:0 0 12px 1rem;">
                    <li>Click the address bar camera icon and allow access</li>
                    <li>Ensure you are on https or localhost</li>
                    <li>Close other apps using the camera</li>
                </ol>
                <div style="display:flex;gap:10px;justify-content:flex-end;margin-top:8px;">
                    <button id="camera-help-close" style="background:transparent;color:#fff;border:1px solid rgba(255,255,255,.2);border-radius:10px;padding:8px 12px;cursor:pointer;">Close</button>
                    <button id="camera-help-retry" style="background:linear-gradient(90deg,#38BDF8,#A78BFA);color:#fff;border:none;border-radius:10px;padding:8px 12px;cursor:pointer;">Retry camera access</button>
                </div>
            </div>`;
        document.body.appendChild(help);
        document.getElementById('camera-help-close').onclick = () => help.remove();
        const retry = document.getElementById('camera-help-retry');
        if (retry) retry.onclick = async () => {
            help.remove();
            if (signStartButton) signStartButton.click();
        };
    }

    // camera dropdown helpers removed

    async function startWebcam() {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            addMessage('Camera API not supported in this browser.');
            showCameraHelp('Your browser does not support camera access. Try Chrome, Firefox, or Edge.');
            return null;
        }

        // Check secure context but be more permissive
        const isLocalHost = ['localhost', '127.0.0.1', '::1', ''].includes(location.hostname);
        if (!window.isSecureContext && !isLocalHost && location.protocol !== 'file:') {
            const msg = 'Camera requires HTTPS. Open this page with https:// or use localhost for testing.';
            addMessage(msg);
            showCameraHelp(msg);
            return null;
        }

        // Try simple constraints first to trigger permission prompt
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ 
                video: { 
                    width: { ideal: 640 }, 
                    height: { ideal: 480 } 
                }, 
                audio: false 
            });
            addMessage('Camera access granted!');
            return stream;
        } catch (err) {
            console.error('Camera access error:', err);
            let msg = 'Unable to access camera.';
            
            if (err && err.name) {
                switch (err.name) {
                    case 'NotAllowedError':
                    case 'PermissionDeniedError':
                        msg = 'Camera permission denied. Click the camera icon in your browser address bar and allow access.';
                        break;
                    case 'NotFoundError':
                    case 'DevicesNotFoundError':
                        msg = 'No camera found on this device. Make sure a camera is connected.';
                        break;
                    case 'NotReadableError':
                    case 'TrackStartError':
                        msg = 'Camera is already in use by another application. Close other apps and try again.';
                        break;
                    case 'OverconstrainedError':
                        msg = 'Camera does not support requested settings. Trying basic mode...';
                        // Try absolute minimum constraints
                        try {
                            const fallbackStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
                            addMessage('Camera accessed with basic settings.');
                            return fallbackStream;
                        } catch (fallbackErr) {
                            msg = 'Camera access failed even with basic settings.';
                        }
                        break;
                    case 'SecurityError':
                        msg = 'Camera blocked by browser security policy. Check your browser settings.';
                        break;
                    case 'TypeError':
                        msg = 'Browser configuration error. Try restarting your browser.';
                        break;
                    default:
                        msg = `Camera error: ${err.name} - ${err.message || 'Unknown error'}`;
                }
            }
            
            addMessage(msg);
            showCameraHelp(msg);
            return null;
        }
    }

    function stopWebcam() {
        const stream = webcamVideo && webcamVideo.srcObject;
        if (stream) {
            try { stream.getTracks().forEach(t => t.stop()); } catch (e) {}
            webcamVideo.srcObject = null;
        }
    }

    // Hide stop button until webcam is on
    if (signStopButton) {
        try { signStopButton.style.display = 'none'; } catch (e) {}
    }

    // === ENHANCED SIGN LANGUAGE PREVIEW ===
    // Array of demo sign language gestures for preview
    const demoSignLanguage = [
        { sign: "Hello ✋", emoji: "✋" },
        { sign: "Yes 👍", emoji: "👍" },
        { sign: "No 👎", emoji: "👎" },
        { sign: "Help ✊", emoji: "✊" },
        { sign: "Bye 👋", emoji: "👋" },
        { sign: "You 👉", emoji: "👉" }
    ];
    
    // Function to get random sign language gesture
    function getRandomSignGesture() {
        const randomIndex = Math.floor(Math.random() * demoSignLanguage.length);
        return demoSignLanguage[randomIndex];
    }
    
    // Function to update sign result display
    function updateSignResult(signText) {
        const signResultDiv = document.getElementById('signResult');
        if (signResultDiv) {
            signResultDiv.textContent = `Detected: ${signText}`;
            // Add visual feedback animation
            signResultDiv.style.background = 'rgba(34, 197, 94, 0.2)';
            signResultDiv.style.transform = 'scale(1.05)';
            
            // Reset after animation
            setTimeout(() => {
                signResultDiv.style.background = 'rgba(56, 189, 248, 0.1)';
                signResultDiv.style.transform = 'scale(1)';
            }, 1000);
        }
    }
    
    if (signStartButton && webcamVideo) {
        signStartButton.addEventListener('click', async function() {
            // Add visual feedback - glow effect
            signStartButton.classList.add('active');
            
            stopWebcam();
            const stream = await startWebcam();
            if (stream) {
                webcamVideo.srcObject = stream;
                
                // Enhanced sign recognition with random preview
                const detectedSign = getRandomSignGesture();
                
                // Update the sign result display
                updateSignResult(detectedSign.sign);
                
                // Also add to chat for logging
                addMessage(`Sign Language Detected: ${detectedSign.sign}`);
                
                // Simulate continuous sign detection every 3-5 seconds
                const signDetectionInterval = setInterval(() => {
                    if (webcamVideo.srcObject) {
                        const newSign = getRandomSignGesture();
                        updateSignResult(newSign.sign);
                        addMessage(`Sign Language Detected: ${newSign.sign}`);
                    } else {
                        clearInterval(signDetectionInterval);
                    }
                }, Math.random() * 2000 + 3000); // Random interval between 3-5 seconds
                
                if (signStopButton) signStopButton.style.display = 'inline-block';
            } else {
                // Remove visual feedback if failed
                signStartButton.classList.remove('active');
                if (signStopButton) signStopButton.style.display = 'none';
            }
        });
    }

    if (signStopButton && webcamVideo) {
        signStopButton.addEventListener('click', function() {
            stopWebcam();
            
            // Remove visual feedback from start button
            signStartButton.classList.remove('active');
            
            // Reset sign result display
            const signResultDiv = document.getElementById('signResult');
            if (signResultDiv) {
                signResultDiv.textContent = 'Detected: –';
                signResultDiv.style.background = 'rgba(56, 189, 248, 0.1)';
                signResultDiv.style.transform = 'scale(1)';
            }
            
            addMessage('Sign recognition stopped.');
            try { signStopButton.style.display = 'none'; } catch (e) {}
        });
    }
});

// Add CSS class for animations
document.addEventListener('DOMContentLoaded', function() {
    // Add animation classes to elements
    const animatedElements = document.querySelectorAll('.feature-card, .impact-card, .timeline-item');
    
    animatedElements.forEach((element, index) => {
        // Add a delay based on the index
        element.style.animationDelay = `${index * 0.2}s`;
    });
});
