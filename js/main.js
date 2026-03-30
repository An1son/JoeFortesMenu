document.addEventListener('DOMContentLoaded', () => {
    
    const tabs = document.querySelectorAll('.menu-tab');
    const pages = document.querySelectorAll('.menu-page');
    const tabsScroll = document.getElementById('tabs-container');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active from all tabs and pages
            tabs.forEach(t => t.classList.remove('active'));
            pages.forEach(p => p.classList.remove('active'));

            // Add active to current
            tab.classList.add('active');
            
            // Show target page
            const targetId = tab.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');

            // Scroll tab into view horizontally if it's partially hidden
            tab.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest',
                inline: 'center'
            });
            
            // Scroll the window exactly to the top of the menu content
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            
            // Re-trigger animations in the new page
            const animateItems = document.querySelectorAll(`#${targetId} .fade-in-up`);
            animateItems.forEach(item => {
                // reset animation
                item.style.animation = 'none';
                item.offsetHeight; // trigger reflow
                item.style.animation = null; 
            });
        });
    });
});
