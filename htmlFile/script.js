const hamMenu = Document.queryselector('.ham-menu');
const offscreenmenu = document.querySelector('.off-screen-menu');
hamMenu.addeventlistener('click',()=>{
     hamMenu.classlist.toggle('active');
offscreenmenu.classlist.toggle('active');
})

