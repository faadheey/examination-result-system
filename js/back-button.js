
(function () {
    const currentPath = window.location.pathname;

    // Do not show navigation on the initial home page.
    if (
        currentPath.endsWith('/index.html') ||
        currentPath === '/'
    ) {
        return;
    }

    // Prevent duplicate navigation bars.
    if (document.querySelector('.navigation-bar')) {
        return;
    }

    // Load shared navigation CSS.
    const scriptUrl = document.currentScript.src;
    const cssUrl = new URL('../css/back-button.css', scriptUrl).href;

    if (!document.querySelector('link[data-navigation-css]')) {
        const stylesheet = document.createElement('link');
        stylesheet.rel = 'stylesheet';
        stylesheet.href = cssUrl;
        stylesheet.setAttribute('data-navigation-css', 'true');
        document.head.appendChild(stylesheet);
    }

    // Create navigation bar.
    const navigationBar = document.createElement('nav');
    navigationBar.className = 'navigation-bar';
    navigationBar.setAttribute('aria-label', 'Page navigation');

    // Create Back button.
    const backButton = document.createElement('button');
    backButton.type = 'button';
    backButton.className = 'navigation-button';
    backButton.setAttribute('aria-label', 'Go back');
    backButton.title = 'Go back';

    backButton.innerHTML = `
        <svg viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="2.5"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">
            <path d="M19 12H5"></path>
            <path d="M12 19l-7-7 7-7"></path>
        </svg>
    `;

    // Create Home button.
    const homeButton = document.createElement('button');
    homeButton.type = 'button';
    homeButton.className = 'navigation-button';
    homeButton.setAttribute('aria-label', 'Go to home');
    homeButton.title = 'Go to home';

    homeButton.innerHTML = `
        <svg viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="2"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">
            <path d="m3 10 9-7 9 7"></path>
            <path d="M5 9v12h14V9"></path>
            <path d="M9 21v-7h6v7"></path>
        </svg>
    `;

    // Back button navigation.
    backButton.addEventListener('click', function () {

        let fallback = '../index.html';

        if (currentPath.endsWith('/student/result.html')) {
            fallback = 'examinations.html';
        } else if (currentPath.endsWith('/teacher/add-student.html')) {
            fallback = 'exams.html';
        } else if (currentPath.endsWith('/teacher/exams.html')) {
            fallback = 'dashboard.html';
        }

        if (document.referrer) {
            try {
                const previousUrl = new URL(document.referrer);

                if (
                    previousUrl.origin === window.location.origin &&
                    previousUrl.href !== window.location.href
                ) {
                    window.history.back();
                    return;
                }
            } catch (error) {
                // Use fallback below.
            }
        }

        window.location.href = fallback;
    });

    // Home button navigation.
    homeButton.addEventListener('click', function () {
        window.location.href = new URL('../index.html', scriptUrl).href;
    });

    navigationBar.appendChild(backButton);
    navigationBar.appendChild(homeButton);

    document.body.appendChild(navigationBar);

})();
