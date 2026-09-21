$(function(){
	/*======================================================================
		1. DOM 요소 캐싱(DOM Elements)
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
		2. 초기 포커스
	  ======================================================================*/
	ipId.focus();
	
	/*======================================================================
		3. 아이디 입력 이벤트
	  ======================================================================*/
	ipId.on("input", function(){
		showMsg(idMsg, "", "");
		showMsg(loginMsg, "", "");
	});
	
	ipId.on("blur", function(){
		if(ipId.val() === "") showMsg(idMsg, "error", "아이디를 입력하세요");
		makeTrim($(this));
	});
	
	/*======================================================================
		4. 비밀번호 입력 이벤트
	  ======================================================================*/	
	ipPw.on("input", function(){
		showMsg(pwMsg, "", "");
		showMsg(loginMsg, "", "");
	});
	
	ipPw.on("blur", function(){
		if(ipPw.val() === "") showMsg(pwMsg, "error", "비밀번호를 입력하세요");
	});
	
	/*======================================================================
		5. 비밀번호 표시 / 숨김
	  ======================================================================*/
	toggle.on("click", function(){
		togglePassword(ipPw, toggleImg);
	});
	
	/*======================================================================
		6. 로그인 요청 전 최종 유효성 검사
	  ======================================================================*/
	loginForm.on("submit", function(e){
		makeTrim(ipId);
		if(ipId.val() === "")
		{
			e.preventDefault();
			idMsg.text("아이디를 입력하세요").addClass("error");
			ipId.focus();
			return;
		}
		
		if(ipPw.val() === "")
		{
			e.preventDefault();
			pwMsg.text("비밀번호를 입력하세요").addClass("error");
			ipPw.focus();
			return;
		}
	});
});