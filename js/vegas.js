$(function() {
    $('#mainimg').vegas({
        slides: [
            { src: './images/1.jpg' },	//1枚目の写真指定
            { src: './images/2.jpg' },	//2枚目の写真指定
            { src: './images/3.jpg' },	//3枚目の写真指定
        ],
		transition: 'fade',
		transitionDuration: 700,
		animation: 'none',
		delay: 5000,
    });
});
