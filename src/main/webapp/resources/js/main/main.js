$(function(){
/* ============================================================ */	
/* [1] 화면 요소 참조                                              */
/* ============================================================ */
	const loginStorageData = $("#loginStorageData");
	const mainMsg = $("#mainMsg");
	
	const storageKey = "savedBranchId";
	
/* ============================================================ */	
/* [2] 서버가 전달한 로그인 결과 읽기	                                */
/* ============================================================ */	
	const loginCompleted = loginStorageData.attr("data-login-completed") === "true";
	const rememberBranch = loginStorageData.attr("data-remember-branch") === "true";
	const branchToRemember = loginStorageData.attr("data-branch-id");
	
/* ============================================================ */	
/* [3] 지점ID 저장				                                */
/* ============================================================ */
	//로그인 성공으로 이동한 화면이 아니면 저장 처리 하지 않음
	if(!loginCompleted) return;
	//체크하지 않았다면 저장하지 않음
	if(!rememberBranch) return;
	//저장한 값이 없는 경우 처리 생략
	if(branchToRemember == null || branchToRemember === "") return;
	
	try
	{
		//같은 키가 있으면 새 지점ID로 교체
		localStorage.setItem(storageKey, branchToRemember);
	}
	catch(e)
	{
		mainMsg.text("지점ID를 저장하지 못했습니다. 다음 로그인 시 직접 입력해주세요.");
	}		
});