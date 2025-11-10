//your JS code here. If required.

const colorSelect = document.getElementById("colorSelect");
const button = document.querySelector('input[type="button"]');

button.addEventListener("click", function(){
	const selectIndex =colorSelect.selectIndex;

	if(selectIndex !== -1) {
		colorSelect.remove(selectIndex)
		
	}else
	{
		alert("please select a color to remove !")
	}
})