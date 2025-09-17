 
        // Smooth scroll to top functionality
        document.addEventListener('DOMContentLoaded', () => {
            const scrollToTopBtn = document.getElementById('scrollToTopBtn');
            const rootElement = document.documentElement;

            function handleScroll() {
                const scrollTotal = rootElement.scrollHeight - rootElement.clientHeight;
                if ((rootElement.scrollTop / scrollTotal) > 0.05) {
                    scrollToTopBtn.classList.add("show");
                } else {
                    scrollToTopBtn.classList.remove("show");
                }
            }

            scrollToTopBtn.addEventListener("click", () => {
                rootElement.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });
            });

            document.addEventListener("scroll", handleScroll);
        });
