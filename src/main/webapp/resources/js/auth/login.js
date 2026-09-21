$(function(){
	/*======================================================================
		1. DOM 요소 캐싱(DOM Elements)
			- 메세지 표시 시 error/success/info 클래스를 교체, 색상은 login.css에서 관리
	  ======================================================================*/
	const ipId = $("#memberId");
	const ipPw = $("#memberPw");
	
	const toggle = $("#toggle");
	const toggleImg = toggle.find("img");
	
	const idMsg = $("#idMsg");
	const pwMsg = $("#pwMsg");
	const loginMsg = $("#loginMsg");
	
	const loginForm = $("#loginForm");
	
	/*======================================================================
		2. 이벤트
	  ======================================================================*/
	// 1) 초기 포커스	  
	ipId.focus();
	
	// 2) 아이디 입력 이벤트
	ipId.on("input", function(){
		showMsg(idMsg, "", "");
		showMsg(loginMsg, "", "");
	});
	
	ipId.on("blur", function(){
		makeTrim(ipId);
		if(ipId.val() === "") showMsg(idMsg, "error", "아이디를 입력하세요");
	});
	
	// 3) 비밀번호 입력 이벤트
	ipPw.on("input", function(){
		showMsg(pwMsg, "", "");
		showMsg(loginMsg, "", "");
	});
	
	ipPw.on("blur", function(){
		if(ipPw.val() === "") showMsg(pwMsg, "error", "비밀번호를 입력하세요");
	});
	
	// 4) 비밀번호 표시/숨김 이벤트
	toggle.on("click", function(){
		togglePassword(ipPw, toggleImg);
	});
	
	// 5) 로그인 요청 전 최종 유효성 검사
	loginForm.on("submit", function(e){
		makeTrim(ipId);
		if(ipId.val() === "")
		{
			e.preventDefault();
			showMsg(idMsg, "error", "아이디를 입력하세요");
			ipId.focus();
			return;
		}
		
		if(ipPw.val() === "")
		{
			e.preventDefault();
			showMsg(pwMsg, "error", "비밀번호를 입력하세요");
			ipPw.focus();
			return;
		}
	});
});