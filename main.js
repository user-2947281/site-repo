        // JavaScript per toggle del menù
        const hamburgerMenu = document.getElementById('hamburger-menu');
        const navMenuMobile = document.getElementById('nav-menu-mobile');

        hamburgerMenu.addEventListener('click', () => {
            navMenuMobile.classList.toggle('active');
        });

        document.addEventListener("DOMContentLoaded", function () {
            // Seleziona le destinazioni
            const destinationAll = document.getElementById('destination-all');
            const destinationBari = document.getElementById('destination-bari');
            const destinationPotenza = document.getElementById('destination-potenza');
            const destinationNisida = document.getElementById('destination-nisida');
            
            // Seleziona gli articoli
            const articleBari = document.getElementById('article-bari');
            const articlePotenza = document.getElementById('article-potenza');
            const articleNisida = document.getElementById('article-nisida');
            
            // Funzione per mostrare solo l'articolo selezionato
            function showArticle(destination) {
                // Nascondi tutti gli articoli
                articleBari.style.display = 'none';
                articlePotenza.style.display = 'none';
                articleNisida.style.display = 'none';
        
                // Mostra solo l'articolo selezionato
                if (destination === 'bari') {
                    articleBari.style.display = 'block';
                } else if (destination === 'potenza') {
                    articlePotenza.style.display = 'block';
                } else if (destination === 'nisida') {
                    articleNisida.style.display = 'block';
                }
            }
        
            // Funzione per mostrare tutti gli articoli
            function showAllArticles() {
                // Mostra tutti gli articoli
                articleBari.style.display = 'block';
                articlePotenza.style.display = 'block';
                articleNisida.style.display = 'block';
            }
        
            // Aggiungi event listeners per ogni destinazione
            destinationAll.addEventListener('click', function () {
                showAllArticles();
            });
        
            destinationBari.addEventListener('click', function () {
                showArticle('bari');
            });
        
            destinationPotenza.addEventListener('click', function () {
                showArticle('potenza');
            });
        
            destinationNisida.addEventListener('click', function () {
                showArticle('nisida');
            });
        });
        