document.addEventListener('DOMContentLoaded', () => {
	const footer1=document.getElementById('footer_js_menu1');
	const footer2=document.getElementById('footer_js_menu2');
	const footer3=document.getElementById('footer_js_menu3');
	const footer4=document.getElementById('footer_js_menu4');
	footer1.innerHTML=`
	    <ul>	  	    
	      <li><a href="index.html">Начало</a></li>
          <li><a href="deinost.html">Дейност</a></li>	  
		  <li><a href="proekti.html">Проекти</a></li>
		  <li><a href="kontakti.html">Контакти</a></li>
		</ul>`;
	footer2.innerHTML=`
	    <ul>	  	    
	      <li><a href="za_nas.html">За нас</a></li>
          <li><a href="novini.html">Новини</a></li>	  
		  <li><a href="galeria.html">Галерия</a></li>
		  <li><a href="certifikati.html">Сертификати</a></li>
		</ul>`;    
	footer3.innerHTML=`
	    <ul class="nolist">	  	    
	      <li><a href="https://www.facebook.com/" title="Facebook ИНЕРТПРО АД" target="_blank"><img src="images/facebook.png" alt="Facebook ИНЕРТПРО АД"></a></li>
          <li><a href="https://www.instagram.com/" title="Instagram ИНЕРТПРО АД" target="_blank"><img src="images/instagram.png" alt="Instagram ИНЕРТПРО АД"></a></li>	  
		  <li><a href="https://x.com/" title="X.com ИНЕРТПРО АД" target="_blank"><img src="images/x.png" alt="x.com ИНЕРТПРО АД"></a></li>
		  <li><a href="https://www.youtube.com/" title="Youtube ИНЕРТПРО АД" target="_blank"><img src="images/youtube.png" alt="Youtube ИНЕРТПРО АД"></a></li>
		  <li><a href="https://www.tiktok.com/" title="TikTok ИНЕРТПРО АД" target="_blank"><img src="images/tiktok.png" alt="TikTok ИНЕРТПРО АД"></a></li>
		</ul>`;   
	footer4.innerHTML=`<div class="logo3"><a href="index.html"><img src="images/mylogo_128.jpg" alt="фирмен сайт на ИНЕРТПРО АД - Ботевград"></a></div>`;	
});	