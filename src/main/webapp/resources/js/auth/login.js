$(function(){
/* ============================================================ */	
/* [1] 화면 요소 참조                                              */
/* ============================================================ */
	const loginForm = $("#loginForm");
	
	//지점ID 저장 체크 박스
	const saveBranchId = $("#saveBranchId");
	
	const branchId = $("#branchId");	
	const staffId = $("#staffId");	
	const staffPw = $("#staffPw");	
	
	const pwToggle = $("#pwToggle");	
	const pwToggleImg = $("#pwToggleImg");
	const hiddenPwIcon = pwToggleImg.attr("src");
	const visiblePwIcon = hiddenPwIcon.replace("eye-off.svg", "eye.svg");
	
	const vwMsg = $("#vwMsg");
	const reqBtn = $("#reqBtn");
	
	//LocalStorage에서 사용할 저장 항목 이름
	const branchIdStorageKey = "dms.savedBranchId";
	
	// 요청 처리 중 중복 제출 방지
	let isSubmitting = false;
	
	// 서버가 전달한 오류코드
	const errorCode = vwMsg.attr("data-error-code");
	
	// 오류 코드별 문구
	const errorMsg =
		{
			branchId_Required : "지점ID를 입력해주세요.",
			staffId_Required : "아이디를 입력해주세요.",
			staffPw_Required : "비밀번호를 입력해주세요.",
			credentials_Invalid : "지점ID, 아이디 또는 비밀번호를 확인해주세요.",
			request_Failed : "로그인 요청을 처리하지 못했습니다. 잠시 후 다시 시도해주세요.",
			access_Denied : "현재 접속이 제한된 계정 또는 지점입니다."
		}	
/* ============================================================ */	
/* [2] Function                                                 */
/* ============================================================ */
	//메세지 처리
	function showMsg(msg, input)
	{
		vwMsg.text(msg);
		if(input)
		{
			input.focus();
		}
	}
	function clearMsg()
	{
		vwMsg.text("");
	}
	function showError(code)
	{
		let msg;
		let input;
		
		switch(code)
		{
			case "branchId_Required" :
				msg = errorMsg.branchId_Required;
				input = branchId;
				break;
			case "staffId_Required" :
				msg = errorMsg.staffId_Required;
				input = staffId;
				break;
			case "staffPw_Required" :
				msg = errorMsg.staffPw_Required;
				input = staffPw;
				break;
			case "credentials_Invalid" :
				msg = errorMsg.credentials_Invalid;
				staffPw.val("");
				input = staffPw;
				break;
			case "access_Denied" :
				msg = errorMsg.access_Denied;
				staffPw.val("");
				input = staffPw;
				break;
			default :
				msg = errorMsg.request_Failed;
				break;
		}
		showMsg(msg, input);
	}
/* ============================================================ */	
/* [3] Event                                             	    */
/* ============================================================ */
	// 저장된 지점ID 복원
	// 로그인 실패로 돌아온 경우에는 서버가 전달한 입력값, 체크 상태 유지
	if(!errorCode)
	{
		try
		{
			//저장된 값이 없으면 null 반환
			const savedBranchId = localStorage.getItem(branchIdStorageKey);
			if(savedBranchId != null && saveBranchId !== "")
			{
				if(branchId.val().trim() === "")
				{
					branchId.val(savedBranchId);
					saveBranchId.prop("checked", true);
				}
			}
		}
		catch(e)
		{
			
		}
	}
	saveBranchId.on("change", function(){
		if(!saveBranchId.prop("checked"))
		{
			try
			{
				localStorage.removeItem(branchIdStorageKey);
			}
			catch(e)
			{
				showMsg("저장된 지점ID를 삭제하지 못했습니다. 브라우저 설정을 확인해주세요.");
			}
		}
	});
	//[3-1] 최초 입력 위치
	if(branchId.val().trim() === "")
	{
		branchId.focus();
	}else
	{
		staffId.focus();
	}
	//[3-2] 비밀번호 토글
	pwToggle.on("click", function(){
		//isHidden = true : type = "password"
		//isHidden = false : type = "text"
		const isHidden = staffPw.attr("type") === "password";
		if(isHidden)
		{
			staffPw.attr("type", "text");
			pwToggleImg.attr({src:visiblePwIcon, alt:"비밀번호 숨기기"});
		}else
		{
			staffPw.attr("type", "password");
			pwToggleImg.attr({src:hiddenPwIcon, alt:"비밀번호 표시"});	
		}
	});
	//[3-3] 입력값 변경시 기존 안내 해제
	branchId.on("input", function(){
		clearMsg();
	});
	staffId.on("input", function(){
		clearMsg();
	});
	staffPw.on("input", function(){
		clearMsg();
	});
	//[3-4] 로그인 제출 전 입력 검사
	loginForm.on("submit", function(e){
		if(isSubmitting)
		{
			e.preventDefault();
			return;		
		}
		clearMsg();
		
		const reqBranchId = branchId.val().trim();
		const reqStaffId = staffId.val().trim();
		const reqStaffPw = staffPw.val();
		
		if(reqBranchId === "")
		{
			e.preventDefault();
			showError("branchId_Required");
			return;
		}
		if(reqStaffId === "")
		{
			e.preventDefault();
			showError("staffId_Required");
			return;
		}
		if(reqStaffPw === "")
		{
			e.preventDefault();
			showError("staffPw_Required");
			return;
		}
		
		branchId.val(reqBranchId);
		staffId.val(reqStaffId);
		
		isSubmitting = true;
		reqBtn.prop("disabled", true);
	});
	//[3-5] 서버가 전달한 오류 코드 읽기
	if(errorCode)
	{
		showError(errorCode);
	}
	//[3-6] 뒤로가기로 화면 복원 시 제출 상태 초기화
	$(window).on("pageshow", function(){
		isSubmitting = false;
		reqBtn.prop("disabled", false);
	});
});