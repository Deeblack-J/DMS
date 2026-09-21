$(function(){
	/*======================================================================
	1. DOM 요소 캐싱 및 상태
	// 메세지 표시 시 error/success/info 클래스를 교체, 색상은 findId.css에서 관리
	======================================================================*/
	// 입력값 및 도메인 select
 	const emailId = $("#emailId");
	const emailDomain = $("#emailDomain");
	const emailDomainOpt = $("#emailDomainOpt");
	const authCode = $("#authCode");
	
	// msg값, 표출값
	const emailMsg = $("#emailMsg");
	const authCodeMsg = $("#authCodeMsg");

	// button(ajax)
	const sendBtn = $("#sendAuthCode");
	const checkBtn = $("#checkAuthCode");

	// 정규식
	const emailRegex = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;
	// 기본 형식 검사 : 공백 없이 아이디@도메인.확장자
	const codeRegex = /^\d{6}$/;
	// 숫자6자리	
	
 	/* =========================================================
	2. 필요한 값
    ========================================================= */
	let requesting = false;			// 발송 또는 확인 요청의 응답을 기다리는중	요청중(true), 요청x(false)
	let completed = false;			// 인증 확인 후 아이디 메일 발송까지 완료	인증완료(true), 인증완료x(false)
	
	let sentEmail = "";				// 인증코드를 발송한 이메일
	const RESEND_SEC = 30;			// 재발송까지 대기해야할 시간(초)
	let resendAt = 0;				// 인증코드 재발송가능 시각
	
	/*======================================================================
	3. 이벤트
	======================================================================*/
	// 이메일 아이디 입력창 이벤트
	emailId.on("input", function(){
		// 아이디 입력창 변화시 기존인증 초기화
		resetAuth();
	});
	emailId.on("blur", function(){
		makeTrim($(this));
	});
	
	// 이메일 도메인 입력창 이벤트
	emailDomain.on("input",function(){
		// 도메인 입력창 변화시 기존인증 초기화
		resetAuth();
	});	
	emailDomain.on("blur", function(){
		makeTrim($(this));
	});
	
	// 이메일 도메인 선택창 이벤트
	emailDomainOpt.on("change", function(){
		const selectedDomain = emailDomainOpt.val();
		emailDomain.val(selectedDomain);
		if(selectedDomain === "")
		{
			emailDomain.prop("readonly", false);
			emailDomain.focus();
		}else
		{
			emailDomain.prop("readonly", true);
		}
		
		// 도메인 선택창 변화시 기존인증 초기화
		resetAuth();
	});
	
	// 인증코드 발송 버튼 이벤트
	sendBtn.on("click", function(){
		// 이미 서버 요청 중이라면(true) 실행하지 않음
		if(requesting) return;
		
		// 아이디를 메일로 발송까지 완료했다면 실행하지 않음
		if(completed) return;
		
		// 재발송 가능 시각이 되지 않았다면 안내 후 종료
		if(Date.now() < resendAt)
		{
			showMsg(emailMsg, "info", "재발송은 마지막 발송 후 30초가 지나면 가능합니다");
			return;
		}
		
		// 이메일 검사
		if(!valEmail()) return;
		makeTrim(emailId.val());
		makeTrim(emailDomain.val());
		
		// 검사 통과 후 서버에 보낼 이메일
		const email = getEmail(emailId, emailDomain);
		
		// 이전 인증정보 초기화(재발송 이벤트 발생시)
		resetAuth();
		
		// 서버요청 시작
		requesting = true;
		
		// 요청중에는 이메일 변경과 인증코드 발송 중복 클릭을 막음
		emailId.prop("readonly", true);
		emailDomain.prop("readonly", true);
		emailDomainOpt.prop("disabled", true);
		sendBtn.prop("disabled", true);
		
		showMsg(emailMsg, "info", "인증코드를 발송하고 있습니다");
		
		// 서버에 키값 이메일 전송
		$.ajax({
			url : contextPath + "/auth/findId/sendCode",
			type : "POST",
			data :
				{
					memberEmail : email
				},
			dataType : "json",
			timeout : 15000,
			success : function(result)
			{
				if(result)
				{	// 인증코드 발송 성공시 (true)
					sentEmail = email;
					
					// 현재시각으로 부터 30초 뒤
					resendAt = Date.now() + RESEND_SEC * 1000;
					
					showMsg(emailMsg, "success", "인증코드를 발송했습니다 5분이내에 인증을 완료하세요");
					
					// 인증코드 입력창 및 확인버튼 활성화
					authCode.prop("disabled", false);
					checkBtn.prop("disabled", false);
					authCode.focus();
				}else
				{	// 인증코드 발송 실패시 (false)
					showMsg(emailMsg, "error", "인증코드 발송에 실패했습니다");
				}
			},
			error : function()
			{	// 통신 오류나 타임아웃등으로 인해 결과를 확인 못한 경우
				showMsg(emailMsg, "error", "발송 결과를 확인하지 못했습니다. 잠시 후 다시 시도해주세요");
			},
			complete : function()
			{	// 성공 실패 여부와 관계없이 요청 종료 후 실행
				requesting = false;
				emailId.prop("readonly", false);
				emailDomainOpt.prop("disabled", false);
				sendBtn.prop("disabled", false);
				// 직접입력일시 도메인 수정 가능
				if(emailDomainOpt.val() === "")
				{
					emailDomain.prop("readonly", false);
				}else
				{
					emailDomain.prop("readonly", true);
				}
			}
		});
	});
	
	// 인증코드 입력창 이벤트
	authCode.on("input", function(){
		// 이전 표시된 인증코드 확인 오류 메세지 초기화
		showMsg(authCodeMsg, "", "");
	});
	authCode.on("blur", function(){
		makeTrim($(this));
	});
	
	// 인증확인 버튼 이벤트
	checkBtn.on("click", function(){
		// 이미 서버 요청 중이라면(true) 실행하지 않음
		if(requesting) return;
		
		// 아이디를 메일로 발송까지 완료했다면 실행하지 않음
		if(completed) return;
		
		// 인증코드를 발송했는지 확인
		if(sentEmail === "")
		{
			showMsg(authCodeMsg, "error", "먼저 인증코드를 발송해주세요");
			return;
		}
		
		// 버튼 클릭시 이메일이 코드를 발송한 이메일과 같은지 확인
		const email = getEmail(emailId, emailDomain);
		if(email !== sentEmail)
		{
			showMsg(authCodeMsg, "error", "이메일이 변경되었습니다. 인증코드를 다시발송해주세요");
			return;
		}
		
		// 인증코드 입력 여부 검사
		if(!valCode()) return;
		
		
		// 서버 요청 시작
		const code = authCode.val();
		requesting = true;
		
		// 요청 중 이메일과 인증코드 수정 방지
		emailId.prop("readonly", true);
		emailDomain.prop("readonly", true);
		emailDomainOpt.prop("disabled", true);
		
		// 요청 중 중복 발송 및 중복 확인 방지
		sendBtn.prop("disabled", true);
		authCode.prop("disabled", true);
		checkBtn.prop("disabled", true);
		
		showMsg(authCodeMsg, "info", "인증 확인 및 아이디 발송을 처리하고 있습니다");
		
		// 이메일과 인증코드 키값을 서버에 전송
		$.ajax({
			url : contextPath + "/auth/findId/confirm",
			type : "POST",
			data :
				{
					memberEmail : sentEmail,
					authCode : code
				},
			dataType : "json",
			timeout : 15000,
			success : function(result)
			{	// 코드 확인과 아이디 메일발송까지 성공(true)
				if(result)
				{
					completed = true;
					showMsg(authCodeMsg, "success", "이메일 주소로 아이디를 발송했습니다");
					alert("이메일 주소로 아이디를 발송했습니다");
				}else
				{
					showMsg(authCodeMsg, "error", "인증 확인 또는 아이디 발송에 실패했습니다. 다시 시도해주세요");
				}
			},
			error : function()
			{	// 응답을 못 받아도 서버에서는 발송했을 수 있음
				showMsg(authCodeMsg, "error", "처리결과를 확인하지 못했습니다. 메일함을 확인해주세요");
			},
			complete : function()
			{
				// 성공 실패에 상관없이 요청 종료
				requesting = false;
				
				emailId.prop("readonly", false);
				emailDomainOpt.prop("disabled", false);
				if(emailDomainOpt.val() === "")
				{
					emailDomain.prop("readonly", false);
				}else
				{
					emailDomain.prop("readonly", true);
				}
				// 완료했다면 버튼을 잠긴 상태로 유지
				if(!completed)
				{
					sendBtn.prop("disabled", false);
					authCode.prop("disabled", false);
					checkBtn.prop("disabled", false);
				}
			}
		});
	});
	
	/*======================================================================
	4. function
	======================================================================*/	
	function resetAuth(){
		// 1. 이전 이메일에 대한 인증정보를 지움
		sentEmail = "";
		completed = false;
		
		// 2. 이전에 입력한 인증코드 지움
		authCode.val("");
		
		// 3. 이메일 및 인증코드 안내 msg 지움
		showMsg(emailMsg, "", "");
		showMsg(authCodeMsg, "", "");
		
		// 4. 인증코드 발송버튼 활성화
		sendBtn.prop("disabled", false);
		
		// 5. 인증코드 입력과 확인버튼 비활성
		authCode.prop("disabled", true);
		checkBtn.prop("disabled", true);
	}
	// 이메일 형식 검사
	function valEmail()
	{
		if(emailId.val() === "")
		{
			showMsg(emailMsg, "error", "이메일 아이디를 입력해주세요");
			emailId.focus();
			return false;
		}
		if(/[\s@]/.test(emailId.val()))
		{
			showMsg(emailMsg, "error", "이메일 아이디에 공백이나 @를 입력할 수 없습니다 ");
			emailId.focus();
			return false;
		}
		if(emailDomain.val() === "")
		{
			showMsg(emailMsg, "error", "이메일 도메인을 입력해주세요");
			emailDomain.focus();
			return false;
		}
		const email = getEmail(emailId, emailDomain);
		if(!emailRegex.test(email))
		{
			showMsg(emailMsg, "error", "공백없이 올바른 이메일을 입력해주세요");
			emailDomain.focus();
			return false;
		}
		showMsg(emailMsg, "", "");
		return true;
	}	
	// 코드 형식 검사
	function valCode()
	{
		if(authCode.val() === "")
		{
			showMsg(authCodeMsg, "error", "인증코드를 입력해주세요");
			authCode.focus();
			return false;
		}
		if(!codeRegex.test(authCode.val()))
		{
			showMsg(authCodeMsg, "error", "인증코드 숫자 6자리를 입력해주세요");
			authCode.focus();
			return false;
		}
		showMsg(authCodeMsg, "", "");
		return true;
	}
});