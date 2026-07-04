// VS Code Portfolio Scripts for Carina's Landing Page

document.addEventListener('DOMContentLoaded', () => {
  initTabsAndExplorer();
  initLineNumbers();
  initSidebarToggle();
  initInteractiveTerminal();
  initTerminalTabs();
  initWindowControls();
  initLayoutControls();
  initActivityBarInteractions();
});

/* -----------------------------------------
   1. Active File Data / Definitions
   ----------------------------------------- */
const fileMetadata = {
  'about.json': { id: 'about', lang: 'JSON', path: 'src > about.json' },
  'skills.js': { id: 'skills', lang: 'JavaScript', path: 'src > skills.js' },
  'projects.py': { id: 'projects', lang: 'Python', path: 'src > projects.py' },
  'contact.md': { id: 'contact', lang: 'Markdown', path: 'src > contact.md' },
  'package.json': { id: 'package', lang: 'JSON', path: 'package.json' },
  'README.md': { id: 'readme', lang: 'Markdown', path: 'README.md' }
};

// State trackers
let openFiles = ['about.json'];
let activeFile = 'about.json';
let currentTheme = 'dracula-pink'; // 'dracula-pink', 'dracula-black', 'theme-light-mode'

/* -----------------------------------------
   2. Tab Switching and Explorer Actions
   ----------------------------------------- */
function initTabsAndExplorer() {
  const fileNodes = document.querySelectorAll('.tree-node[data-file]');
  const tabsBar = document.getElementById('editor-tabs');
  const breadcrumbs = document.getElementById('breadcrumbs-bar');
  const langIndicator = document.getElementById('lang-indicator');

  // Switch to a file
  window.switchToFile = function(fileName) {
    if (!fileMetadata[fileName]) return;

    activeFile = fileName;

    // 1. Add file to openFiles if not present
    if (!openFiles.includes(fileName)) {
      openFiles.push(fileName);
    }

    // 2. Render Tabs
    renderTabs();

    // 3. Switch Code Viewports
    document.querySelectorAll('.code-content').forEach(el => el.classList.remove('active'));
    
    const targetCode = document.getElementById(`code-${fileMetadata[fileName].id}`);
    if (targetCode) {
      targetCode.classList.add('active');
    }

    // 4. Update Sidebar Node States
    document.querySelectorAll('.tree-node[data-file]').forEach(node => {
      if (node.getAttribute('data-file') === fileName) {
        node.classList.add('active');
      } else {
        node.classList.remove('active');
      }
    });

    // 5. Update Breadcrumbs and footer labels
    breadcrumbs.innerHTML = fileMetadata[fileName].path.split(' > ').map(p => `<span>${p}</span>`).join(' &gt; ');
    langIndicator.textContent = fileMetadata[fileName].lang;

    // 6. Regenerate Line Numbers
    initLineNumbers();
  };

  // Render the Tab elements in the top bar
  function renderTabs() {
    tabsBar.innerHTML = '';
    
    openFiles.forEach(file => {
      const meta = fileMetadata[file];
      const iconClass = file.endsWith('.json') ? 'json-icon' :
                        file.endsWith('.js') ? 'js-icon' :
                        file.endsWith('.py') ? 'py-icon' : 'md-icon';
      const iconText = file.endsWith('.json') ? '{}' :
                       file.endsWith('.js') ? 'JS' :
                       file.endsWith('.py') ? 'Py' : 'M↓';

      const tab = document.createElement('div');
      tab.className = `tab ${file === activeFile ? 'active' : ''}`;
      tab.setAttribute('data-file', file);

      tab.innerHTML = `
        <span class="file-icon ${iconClass}">${iconText}</span>
        <span class="tab-label">${file}</span>
        <span class="tab-close" data-close="${file}">&times;</span>
      `;

      // Tab click events
      tab.addEventListener('click', (e) => {
        if (e.target.classList.contains('tab-close') || e.target.hasAttribute('data-close')) {
          e.stopPropagation();
          closeFile(file);
        } else {
          switchToFile(file);
        }
      });

      tabsBar.appendChild(tab);
    });
  }

  // Close an open tab
  function closeFile(fileName) {
    openFiles = openFiles.filter(f => f !== fileName);
    
    if (openFiles.length === 0) {
      // If no tabs left open, open README.md or default
      openFiles = ['README.md'];
      activeFile = 'README.md';
    } else if (activeFile === fileName) {
      // If we closed the active file, switch to the last open tab
      activeFile = openFiles[openFiles.length - 1];
    }
    
    switchToFile(activeFile);
  }

  // File nodes in the explorer click
  fileNodes.forEach(node => {
    node.addEventListener('click', () => {
      const fileName = node.getAttribute('data-file');
      switchToFile(fileName);
      
      // Auto collapse sidebar drawer on mobile
      if (window.innerWidth <= 768) {
        const sidebar = document.getElementById('ide-sidebar');
        if (sidebar && !sidebar.classList.contains('collapsed')) {
          window.toggleSidebar();
        }
      }
    });
  });

  // Initial tab render
  renderTabs();
}

/* -----------------------------------------
   3. Line Numbers Generation
   ----------------------------------------- */
function initLineNumbers() {
  const lineNumbersContainer = document.getElementById('editor-line-numbers');
  const activeViewport = document.querySelector('.code-content.active');
  const lnCountIndicator = document.getElementById('ln-count');
  
  if (!lineNumbersContainer || !activeViewport) return;

  // Clear line numbers container
  lineNumbersContainer.innerHTML = '';
  
  // Count lines based on text contents
  const text = activeViewport.textContent || '';
  const lines = text.split('\n');
  const totalLines = lines.length;

  for (let i = 1; i <= totalLines; i++) {
    const lineNum = document.createElement('div');
    lineNum.textContent = i;
    lineNumbersContainer.appendChild(lineNum);
  }

  lnCountIndicator.textContent = totalLines;
}

/* -----------------------------------------
   4. Sidebar Explorer Toggles
   ----------------------------------------- */
function initSidebarToggle() {
  const sidebar = document.getElementById('ide-sidebar');
  const toggleBtn = document.getElementById('sidebar-toggle-btn');
  const explorerIcon = document.querySelector('.activity-icon[title="Explorer"]');

  // Collapse sidebar by default on mobile screens
  if (window.innerWidth <= 768 && sidebar) {
    sidebar.classList.add('collapsed');
    if (toggleBtn) toggleBtn.innerHTML = '&#9654;';
    if (explorerIcon) explorerIcon.classList.remove('active');
  }

  window.toggleSidebar = function() {
    sidebar.classList.toggle('collapsed');
    if (sidebar.classList.contains('collapsed')) {
      if (toggleBtn) toggleBtn.innerHTML = '&#9654;'; // right arrow
      explorerIcon.classList.remove('active');
    } else {
      if (toggleBtn) toggleBtn.innerHTML = '&#9664;'; // left arrow
      explorerIcon.classList.add('active');
    }
  };

  if (toggleBtn) toggleBtn.addEventListener('click', toggleSidebar);
  if (explorerIcon) explorerIcon.addEventListener('click', toggleSidebar);
}

/* -----------------------------------------
   5. Interactive CLI Terminal
   ----------------------------------------- */
function initInteractiveTerminal() {
  const cliInput = document.getElementById('cli-input');
  const cliLog = document.getElementById('cli-log');
  const terminalScreen = document.getElementById('terminal-screen');
  
  if (!cliInput || !cliLog) return;

  // Custom dev jokes
  const jokes = [
    "Why do programmers wear glasses? Because they can't C#.",
    "There are 10 kinds of people in this world: Those who understand binary, and those who don't.",
    "['hip', 'hip'] (hip hip array!)",
    "A SQL query goes into a bar, walks up to two tables and asks, 'Can I join you?'",
    "How many programmers does it take to change a light bulb? None, that's a hardware problem."
  ];

  // Command response map
  const runCommand = (commandString) => {
    const command = commandString.trim().toLowerCase();
    
    // Command logger output helper
    const logOutput = (text, isError = false) => {
      const div = document.createElement('div');
      if (isError) div.style.color = '#ff5555';
      div.innerHTML = text;
      cliLog.appendChild(div);
    };

    // Print command input
    const inputEcho = document.createElement('div');
    inputEcho.innerHTML = `<span class="terminal-prompt">carina-codes $</span> ${commandString}`;
    cliLog.appendChild(inputEcho);

    if (command === '') return;

    switch (command) {
      case 'help':
        logOutput('Available commands:');
        logOutput('  <span class="code-highlight">about</span>     - Open and view about.json (Bio)');
        logOutput('  <span class="code-highlight">skills</span>    - Open and view skills.js (Stack)');
        logOutput('  <span class="code-highlight">projects</span>  - Open and view projects.py (Workspace details)');
        logOutput('  <span class="code-highlight">contact</span>   - Open and view contact.md (Links)');
        logOutput('  <span class="code-highlight">clear</span>     - Clear terminal logs');
        logOutput('  <span class="code-highlight">repo</span>      - Go to project GitHub repository');
        logOutput('  <span class="code-highlight">joke</span>      - Print a random developer joke');
        logOutput('  <span class="code-highlight">run</span>       - Run python build script simulation');
        break;

      case 'about':
      case 'bio':
      case 'info':
        logOutput('Opening about.json in editor...');
        switchToFile('about.json');
        break;

      case 'skills':
      case 'tech':
      case 'stack':
        logOutput('Opening skills.js in editor...');
        switchToFile('skills.js');
        break;

      case 'projects':
      case 'work':
        logOutput('Opening projects.py in editor...');
        switchToFile('projects.py');
        break;

      case 'contact':
      case 'social':
        logOutput('Opening contact.md in editor...');
        switchToFile('contact.md');
        break;

      case 'clear':
      case 'cls':
        cliLog.innerHTML = '';
        break;

      case 'repo':
      case 'github':
        logOutput('Navigating to GitHub repository <a href="https://github.com/carina-codes" target="_blank" style="color: #ff79c6">github.com/carina-codes</a>...');
        window.open('https://github.com/carina-codes', '_blank');
        break;

      case 'joke':
        const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
        logOutput(`💬 ${randomJoke}`);
        break;

      case 'run':
        window.triggerRunAndDebug();
        break;

      default:
        logOutput(`bash: command not found: ${command}. Type <span class="code-highlight">help</span> to view lists.`, true);
    }

    // Scroll to bottom of terminal
    terminalScreen.scrollTop = terminalScreen.scrollHeight;
  };

  cliInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const cmdText = cliInput.value;
      runCommand(cmdText);
      cliInput.value = '';
    }
  });

  // Focus terminal prompt on click
  terminalScreen.addEventListener('click', () => {
    if (document.activeElement !== cliInput) {
      cliInput.focus();
    }
  });
}

/* -----------------------------------------
   6. Terminal Tabs Switching
   ----------------------------------------- */
function initTerminalTabs() {
  const tabs = document.querySelectorAll('.term-tab');
  
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Toggle Tab headers active states
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Toggle Active Pane window content
      const targetPaneId = tab.getAttribute('data-pane');
      document.querySelectorAll('.terminal-pane').forEach(pane => {
        pane.classList.remove('active');
      });

      const targetPane = document.getElementById(targetPaneId);
      if (targetPane) {
        targetPane.classList.add('active');
        
        // Auto focus CLI terminal if chosen
        if (targetPaneId === 'pane-terminal') {
          const cliInput = document.getElementById('cli-input');
          if (cliInput) cliInput.focus();
        }
      }
    });
  });
}

/* -----------------------------------------
   7. Window Control Dot Click Actions
   ----------------------------------------- */
function initWindowControls() {
  const closeBtn = document.querySelector('.control-dot.close');
  const minimizeBtn = document.querySelector('.control-dot.minimize');
  const expandBtn = document.querySelector('.control-dot.expand');
  
  const wrapper = document.querySelector('.ide-wrapper');
  const termOverlay = document.getElementById('terminated-overlay');
  const restoreBtn = document.getElementById('reopen-workspace-btn');
  const minDock = document.getElementById('minimized-dock');

  // Close connection overlay triggers
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      termOverlay.classList.add('active');
    });
  }

  if (restoreBtn) {
    restoreBtn.addEventListener('click', () => {
      termOverlay.classList.remove('active');
    });
  }

  // Minimize actions
  if (minimizeBtn) {
    minimizeBtn.addEventListener('click', () => {
      wrapper.classList.add('minimized');
      minDock.classList.add('active');
    });
  }

  if (minDock) {
    minDock.addEventListener('click', () => {
      wrapper.classList.remove('minimized');
      minDock.classList.remove('active');
    });
  }

  // Expand standard Fullscreen triggers
  if (expandBtn) {
    expandBtn.addEventListener('click', () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    });
  }
}

/* -----------------------------------------
   8. Top Layout Grid Controls
   ----------------------------------------- */
function initLayoutControls() {
  const layoutBtns = document.querySelectorAll('.layout-btn');
  const terminal = document.getElementById('ide-terminal');

  if (layoutBtns.length >= 3) {
    // Button 1: Toggle Sidebar Explorer
    layoutBtns[0].addEventListener('click', () => {
      window.toggleSidebar();
    });

    // Button 2: Toggle Terminal Panel
    layoutBtns[1].addEventListener('click', () => {
      if (terminal.style.display === 'none') {
        terminal.style.display = 'flex';
      } else {
        terminal.style.display = 'none';
      }
    });

    // Button 3: Theme Switcher
    layoutBtns[2].addEventListener('click', () => {
      window.cycleThemes();
    });
  }

  // Global cycle theme helper
  window.cycleThemes = function() {
    const body = document.body;
    body.classList.remove('theme-dracula-pink', 'theme-dracula-black', 'theme-light-mode');
    
    if (currentTheme === 'dracula-pink') {
      currentTheme = 'dracula-black';
      body.classList.add('theme-dracula-black');
    } else if (currentTheme === 'dracula-black') {
      currentTheme = 'theme-light-mode';
      body.classList.add('theme-light-mode');
    } else {
      currentTheme = 'dracula-pink';
      body.classList.add('theme-dracula-pink');
    }
  };
}

/* -----------------------------------------
   9. Activity Bar Interactive Click Handlers
   ----------------------------------------- */
function initActivityBarInteractions() {
  const searchIcon = document.querySelector('.activity-icon[title="Search"]');
  const gitIcon = document.querySelector('.activity-icon[title="Source Control"]');
  const debugIcon = document.querySelector('.activity-icon[title="Run and Debug"]');
  const settingsIcon = document.querySelector('.activity-icon[title="Settings"]');

  const cliLog = document.getElementById('cli-log');
  const terminalScreen = document.getElementById('terminal-screen');
  const termHeaderTerminal = document.querySelector('[data-pane="pane-terminal"]');
  const termHeaderOutput = document.querySelector('[data-pane="pane-output"]');

  const switchTabAndPrint = (tabHeader, actionName, contentHtml) => {
    if (tabHeader) tabHeader.click();
    
    const div = document.createElement('div');
    div.innerHTML = `<br><span style="color: #ff79c6;">[system-event] Executing ${actionName}...</span><br>${contentHtml}<br>`;
    cliLog.appendChild(div);
    
    if (terminalScreen) {
      terminalScreen.scrollTop = terminalScreen.scrollHeight;
    }
  };

  // Click Search Icon
  if (searchIcon) {
    searchIcon.addEventListener('click', () => {
      switchTabAndPrint(termHeaderTerminal, 'workspace search', 
        `Searching for occurrences of 'Carina'...<br>` + 
        `  - <span style="color: #ff79c6;">about.json</span>: "name": "Carina"<br>` + 
        `  - <span style="color: #ff79c6;">skills.js</span>: name: 'Carina'<br>` + 
        `  - <span style="color: #ff79c6;">projects.py</span>: self.owner = "Carina"<br>` + 
        `Found 3 results. Run <span class="code-highlight">help</span> to view files.`
      );
    });
  }

  // Click Source Control Icon (Git simulation)
  if (gitIcon) {
    gitIcon.addEventListener('click', () => {
      switchTabAndPrint(termHeaderTerminal, 'git status',
        `<span style="color: #6a9955;">On branch main</span><br>` +
        `Your branch is up to date with 'origin/main'.<br>` +
        `nothing to commit, working tree clean (everything is safe on GitHub!)`
      );
    });
  }

  // Run & Debug script execution simulator
  window.triggerRunAndDebug = function() {
    if (termHeaderOutput) termHeaderOutput.click();
    
    const outputPane = document.getElementById('pane-output');
    if (outputPane) {
      outputPane.innerHTML = `<span style="color: #ff79c6;">[compiler] Running python projects.py...</span><br>`;
      
      const lines = [
        `[load] resolving module dependencies...`,
        `[load] import sys, time, json`,
        `[exec] class ActiveWorkspace initialized.`,
        `<span style="color: #50fa7b;">&gt; Carina is currently working...</span>`,
        `<span style="color: #50fa7b;">&gt; Stay tuned, amazing things are coming.</span>`,
        `[exec] Process finished with exit status 0`
      ];

      lines.forEach((line, index) => {
        setTimeout(() => {
          outputPane.innerHTML += `<div>${line}</div>`;
        }, (index + 1) * 350);
      });
    }
  };

  if (debugIcon) {
    debugIcon.addEventListener('click', triggerRunAndDebug);
  }

  // Settings click cycles themes
  if (settingsIcon) {
    settingsIcon.addEventListener('click', () => {
      window.cycleThemes();
    });
  }
}
