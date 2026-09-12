// signup.js의 DOM 준비 콜백에서 createSignupStep1()을 한 번 호출합니다.
// 실행 순서: DOM/상태 준비 → 이벤트 등록 → updateUI() → 검증 함수 반환.
// 아래 함수 선언들은 정의만 하며, 호출되기 전에는 실행되지 않습니다.
// 상태 흐름: idle → sending → sent → verifying → verified.
// 서버 API: sendCode(memberEmail), checkCode(memberEmail, authCode), 응답은 boolean.
// 브라우저의 시간/인증 상태는 화면 제어용입니다. 서버에서도 인증과 만료를 검증해야 합니다.
function createSignupStep1(){
	/*======================================================================
	// 메시지 표시 시 error/success/info 클래스를 교체합니다. 색상은 signup.css에서 관리합니다.
	1. DOM 요소 캐싱 및 상태
	======================================================================*/
	// 입력값 및 도메인 select
 	const ipEmailId = $("#emailId");
	const ipEmailDomain = $("#emailDomain");
	const ipAuthCode = $("#authCode");
	const emailDomainOpt = $("#emailDomainOpt");

	// msg값, 표출값
	const emailMsg = $("#emailMsg");
	const authCodeMsg = $("#authCodeMsg");
	const resendTimer = $("#resendTimer");
	const authTimer = $("#authTimer");

	// button(ajax)
	const sendAuthCode = $("#sendAuthCode");
	const checkAuthCode = $("#checkAuthCode");

	// 정규식
	const emailRegex = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;
	// 기본 형식 검사 : 공백 없이 아이디@도메인.확장자
	const codeRegex = /^\d{6}$/;
	// 숫자6자리

	// 인증 상태: 문자열을 바꾼 뒤 updateUI()를 호출해야 화면에도 반영됩니다.
	// idle : 인증코드 발송전, sending : 발송 요청중, sent: 발송 완료, 인증대기
	// verifying : 인증확인중, verified : 인증완료, expired : 인증만료, error : 요청 실패
	let emailAuthStatus = "idle";
	// 발송 성공 당시 이메일주소. 현재 입력값과 같은 이메일주소인지 확인할 때 사용합니다.
	let authRequestedEmail = "";
	// 인증 성공 당시 이메일주소. 인증 완료 후 이메일주소를 바꿔 가입하는 일을 막습니다.
	let verifiedEmail = "";
	// 최근 검증에서 이동할 입력칸, 이동할 곳이 없으면 null
	let invalidInput = null;
	
	// 인증에 주어지는 시간(초)
	const AUTH_SEC = 180;
	// 재발송까지 대기해야할 시간(초)
	const RESEND_SEC = 30;
	// 인증 종료 시각(밀리초). 0은 아직 설정하지 않았다는 초기값입니다.
	let authExpiresAt = 0;
	// 재발송 허용 시각(밀리초). 대기시간 자체가 아니라 미래의 시각입니다.
	let resendAvailableAt = 0;
	// setInterval이 반환한 작업 번호. 남은 시간이 아니며 null은 작업 없음입니다.
	let timerId = null;
	// 현재 유효한 작업의 버전. 이메일 수정/새 요청/만료 때 증가합니다.
	let requestVersion = 0;

	/*======================================================================
	2. 입력값 읽기 및 단계 통과 검사
	======================================================================*/
	//다음단계로 넘어갈수 있는 지 확인
	function valStep1()
	{
		invalidInput = null;
		if(emailAuthStatus === "sending")
		{
	        emailMsg.removeClass("error success info").addClass("info").text("인증코드를 발송 중입니다. 잠시 기다려주세요");
	        return false;
	    }
	
	    if(emailAuthStatus === "verifying")
	    {
	        emailMsg.removeClass("error success info").addClass("info").text("인증코드를 확인 중입니다. 잠시 기다려주세요");
	        return false;
	    }
		if(valEmail() === false)
		{
			focusInvalid();
			return false;
		}
		if(emailAuthStatus === "verified" && verifiedEmail === getEmail())
		{
			emailMsg.removeClass("error success info").addClass("success").text("이메일 인증이 완료되었습니다");
			return true;
		}
		if(emailAuthStatus === "sent" && authRequestedEmail === getEmail())
		{
			emailMsg.removeClass("error success info").addClass("info").text("인증코드를 입력하고 인증을 완료해주세요");
			invalidInput = ipAuthCode;
			return false;
		}
		// 미발송 만료 발송 실패시 다음 행동인 발송 버튼으로 이동
		emailMsg.removeClass("error success info").addClass("info").text("인증코드를 발송하여 이메일 인증을 진행해주세요");
		invalidInput = sendAuthCode;
		return false;
	}
	function focusInvalid()
	{
		if(invalidInput !== null)
		{
			//요청중 비활성화되었거나 아직 숨겨져있으면 이동하지 않음
			if(invalidInput.is(":visible") && !invalidInput.prop("disabled"))
			{
				invalidInput.focus();
			}
		}
	}
	// 이메일주소
    function getEmail(){ return ipEmailId.val() + "@" + ipEmailDomain.val(); }

    //이메일 형식 검사
    function valEmail()
    {
		invalidInput = null;
		if(ipEmailId.val() === "")
		{
			emailMsg.removeClass("error success info").addClass("error").text("이메일 아이디를 입력해주세요");
			invalidInput = ipEmailId;
			return false;
		}
		if(/[\s@]/.test(ipEmailId.val()))
		{
			emailMsg.removeClass("error success info").addClass("error").text("이메일 아이디에 공백이나 @를 입력할 수 없습니다");
			invalidInput = ipEmailId;
			return false;
		}
		
		
		if(ipEmailDomain.val() === "")
		{
			emailMsg.removeClass("error success info").addClass("error").text("이메일 도메인을 입력해주세요");
			invalidInput = ipEmailDomain;
			return false;
		}

		if(!emailRegex.test(getEmail()))
		{
			emailMsg.removeClass("error success info").addClass("error").text("공백없이 올바른 이메일을 입력해주세요");
			invalidInput = ipEmailDomain;
			return false;
		}
		emailMsg.removeClass("error success info").text("");
		return true;
	}

	/*======================================================================
	3. 현재 상태를 화면에 반영
	======================================================================*/
	// 바깥 함수의 emailAuthStatus를 직접 읽으므로 인자가 필요 없습니다.
	// 이 함수는 상태를 변경하지 않고 입력칸과 버튼에 현재 상태를 반영합니다.
	function updateUI()
	{
		//공통 기본값 -> 이메일 수정 가능
		ipEmailId.prop("readonly", false);
		emailDomainOpt.prop("disabled", false);
		if(emailDomainOpt.val() === "")
		{
			ipEmailDomain.prop("readonly", false);
		}else
		{
			ipEmailDomain.prop("readonly", true);
		}

		//emailAuthStatus 별 분기 처리
		switch(emailAuthStatus)
		{
			case "sending" :
			case "verifying" :
				//요청 중 : 이메일 수정 및 버튼 사용 차단
				//이메일 아이디 입력창, 도메인 입력창, 도메인 선택창 비활성화
				ipEmailId.prop("readonly", true);
				ipEmailDomain.prop("readonly",true);
				emailDomainOpt.prop("disabled", true);
				// 인증코드 발송, 인증코드 입력창, 인증코드 확인 비활성화
				sendAuthCode.prop("disabled", true);
				ipAuthCode.prop("disabled", true);
				checkAuthCode.prop("disabled", true);
				break;

			case "sent" :
				//발송 완료 : 코드 입력 및 확인 가능

				// 현재시각(밀리초)이 재발송가능시각보다 작을 경우 : 인증코드 발송 비활성화
				if(Date.now() < resendAvailableAt)
				{
					sendAuthCode.prop("disabled", true);
				}
				else
				{
					// 현재시각(밀리초)이 재발송가능시각보다 같거나 클 경우 : 인증코드 발송 활성화
					sendAuthCode.prop("disabled", false);
				}

				//인증코드 발송 입력창 활성화
				ipAuthCode.prop("disabled", false);
				//인증코드 확인 버튼 활성화
				checkAuthCode.prop("disabled", false);
				break;

			case "verified" :
				//인증 완료 : 발송 및 코드 확인 차단
				//이메일은 수정 가능하며, 수정시 resetAuth() 실행

				// 인증코드 발송, 인증코드 입력창, 인증코드 확인 비활성화
				sendAuthCode.prop("disabled", true);
				ipAuthCode.prop("disabled", true);
				checkAuthCode.prop("disabled", true);
				break;

			case "idle" :
			case "expired" :
			case "error" :
			default :
				//인증 전, 만료, 오류 : 발송부터 다시 진행

				// 발송 버튼은 활성화하고, 코드 입력 및 확인은 비활성화합니다.
				sendAuthCode.prop("disabled", false);
				ipAuthCode.prop("disabled", true);
				checkAuthCode.prop("disabled", true);
				break;
		}
	}

	/*======================================================================
	4. 타이머 시작 → 갱신 → 중지
	======================================================================*/
	//인증코드 발송 성공 후 타이머 시작
	function startTimer()
	{
		stopTimer();
		// 현재 시각을 밀리초 숫자로 읽습니다. 저장한 now는 자동으로 증가하지 않습니다.
		const now = Date.now();

		// 초 단위 설정에 1000을 곱해 현재 시각과 같은 밀리초 단위로 맞춥니다.
		authExpiresAt = now + AUTH_SEC * 1000;
		resendAvailableAt = now + RESEND_SEC * 1000;

		// 즉시 한 번 표시한 뒤, 약 1초 간격으로 두 시간 표시를 함께 갱신합니다.
		updateTimer();
		// updateTimer()가 아니라 함수 자체를 전달합니다. 재호출 시마다 현재 시각을 읽습니다.
		timerId = setInterval(updateTimer, 1000);
	}

	//남은 시간 표시
	function updateTimer()
	{
		// 현재 시각을 밀리초 숫자로 읽습니다. 저장한 now는 자동으로 증가하지 않습니다.
		const now = Date.now();

		// 종료 시각 - 현재 시각 = 남은 밀리초. /1000으로 초로 바꿉니다.
		// ceil은 올림(0.2초 → 1초), max는 음수가 표시되지 않도록 0을 하한으로 둡니다.
		const authRemain = Math.max(0, Math.ceil((authExpiresAt - now) / 1000));

		const resendRemain = Math.max(0, Math.ceil((resendAvailableAt - now) / 1000));

		if(authRemain === 0)
		{
			expireAuth();
			return;
		}

		// 예: 125초 → 2분 5초. padStart는 초를 05처럼 두 자리로 표시합니다.
		const min = Math.floor(authRemain / 60);
		const sec = authRemain % 60;

		authTimer.removeClass("error").text("인증 남은 시간 " + min + ":" + String(sec).padStart(2,"0"));

		if(resendRemain > 0)
		{
			resendTimer.text(resendRemain + " 초 후 재발송 가능");
		}else
		{
			resendTimer.text("재발송 가능합니다");
		}

		updateUI();
	}

	// 반복 타이머 중지
	function stopTimer()
	{
		if(timerId !== null)
		{
			// 반복 작업을 실제로 중지합니다. timerId = null만으로는 멈추지 않습니다.
			clearInterval(timerId);
			timerId = null;
		}
	}

	/*======================================================================
	5. 인증 정보 초기화 및 만료 처리
	======================================================================*/
	// 이메일 수정 또는 새 발송 전에 이전 인증을 정리합니다.
	// 이메일 입력값은 유지합니다. 재발송 실패 시 이전 인증을 복구하지 않는 방식입니다.
	// 서버 요청 자체를 취소하거나 서버의 인증 정보를 삭제하는 함수는 아닙니다.
	function resetAuth(){
		requestVersion++;

		stopTimer();

		emailAuthStatus = "idle";
		authRequestedEmail = "";
		verifiedEmail = "";

		authExpiresAt = 0;
		resendAvailableAt = 0;

		ipAuthCode.val("");
		emailMsg.removeClass("error success info").text("");
		authCodeMsg.removeClass("error success info").text("");
		resendTimer.text("");
		authTimer.removeClass("error").text("");

		updateUI();
	}

	// resetAuth와 달리 expired 상태와 만료 안내를 남깁니다.
	function expireAuth()
	{
		// 만료 후 도착한 확인 응답이 verified로 되돌리지 못하도록 버전을 증가시킵니다.
		requestVersion++;
		stopTimer();

		emailAuthStatus = "expired";
		verifiedEmail = "";
		authRequestedEmail = "";

		authExpiresAt = 0;
		resendAvailableAt = 0;

		authTimer.addClass("error").text("인증 시간이 만료되었습니다");
		resendTimer.text("");
		authCodeMsg.removeClass("error success info").addClass("error").text("인증코드를 다시 발송해주세요");

		updateUI();
	}

	/*======================================================================
	6. 이벤트: 이메일 수정 → 코드 발송 → 코드 확인
	======================================================================*/
	//이메일 도메인 선택창 이벤트
	emailDomainOpt.on("change", function(){
		const selectedDomain = emailDomainOpt.val();
		ipEmailDomain.val(selectedDomain);
		if(selectedDomain === "")
		{
			ipEmailDomain.focus();
		}

		//도메인 선택창 변화시 기존인증 초기화
		resetAuth();
	});

	//이메일 입력창 input, blur 이벤트
	ipEmailId.on("input",function(){
		//이메일아이디 입력창 input 발생시 기존인증 초기화
		resetAuth();
	});
	
	//이메일 도메인 입력창 input, blur 이벤트
	ipEmailDomain.on("input",function(){
		//이메일도메인 입력창 input 발생시 기존인증 초기화
		resetAuth();
	});
	
	//인증코드 발송 버튼 클릭 이벤트
	sendAuthCode.on("click",function(){
		if(emailAuthStatus === "sending" || emailAuthStatus === "verifying" || emailAuthStatus === "verified") return;

		if(Date.now() < resendAvailableAt) return;

		if(valEmail() === false)
		{
			focusInvalid();
			return;
		}

		//30초 지난 후 재발송 클릭시, 이전 발송건에 한한 정보 정리
		// 번호는 이메일 입력 때도 증가하므로 첫 발송 번호가 반드시 1인 것은 아닙니다.
		resetAuth();

		const reqEmail = getEmail();
		// 요청 시작 시점의 번호를 복사합니다. 이후 requestVersion이 바뀌어도 thisReq는 그대로입니다.
		const thisReq = requestVersion;

		// 새 발송 과정 시작
		emailAuthStatus = "sending";
		emailMsg.removeClass("error success info").addClass("info").text("인증코드를 발송하고 있습니다");
		updateUI();

		$.ajax({
			url : contextPath + "/auth/email/sendCode",
			type : "POST",
			data :
				{
					memberEmail : reqEmail
				},
			dataType : "json",
			timeout : 15000, // 응답 대기 제한 15초. 인증 유효시간 180초와는 별개입니다.
			// HTTP/JSON 응답 수신 성공입니다. 실제 업무 성공 여부는 result === true로 확인합니다.
			success : function(result)
			{
				// 현재 버전과 다르면 이미 무효화된 요청입니다. 늦은 응답으로 화면을 덮어쓰지 않습니다.
				if(thisReq !== requestVersion) return;

				if(getEmail() !== reqEmail)
				{
					resetAuth();
					emailMsg.removeClass("error success info").addClass("error").text("이메일이 변경되었습니다. 다시 발송해주세요");
					return;
				}

				if(result === true)
				{
					emailAuthStatus = "sent";
					authRequestedEmail = reqEmail;
					emailMsg.removeClass("error success info").addClass("success").text("인증코드를 발송했습니다");
					//인증코드 발송 성공시 타이머 실행
					startTimer();
					ipAuthCode.focus();
				}else
				{
					emailAuthStatus = "error";
					emailMsg.removeClass("error success info").addClass("error").text("인증코드를 발송하지 못했습니다");
				}
			},
			error : function()
			{
				if(thisReq !== requestVersion) return;
				emailAuthStatus = "error";
				emailMsg.removeClass("error success info").addClass("error").text("발송요청에 실패했습니다. 다시 시도해주세요");
			},
			// 성공/실패 후 공통 처리. 무효화된 요청이면 여기서도 아무 작업을 하지 않습니다.
			complete : function()
			{
				if(thisReq !== requestVersion) return;
				updateUI();
			}
		});
	});

	checkAuthCode.on("click", function(){
		// 확인 중 중복 클릭 방지
		if(emailAuthStatus === "verifying") return;

		// 인증코드 발송 전 인증코드 확인 클릭시
		if(emailAuthStatus !== "sent" || authRequestedEmail !== getEmail())
		{
			authCodeMsg.removeClass("error success info").addClass("error").text("먼저 인증코드를 발송해주세요");
			return;
		}

		// 타이머 표시가 갱신되기 전에도 실제 만료 여부 확인
		if(Date.now() >= authExpiresAt)
		{
			expireAuth();
			return;
		}

		// 빈 입력 안내를 먼저 하고, 그다음 숫자 6자리 형식을 확인합니다.
		if(ipAuthCode.val().trim() === "")
		{
			authCodeMsg.removeClass("error success info").addClass("error").text("인증코드를 입력해주세요");
			ipAuthCode.focus();
			return;
		}
		const code = ipAuthCode.val();
		if(!codeRegex.test(code))
		{
			authCodeMsg.removeClass("error success info").addClass("error").text("인증코드 숫자 6자리를 입력해주세요");
			ipAuthCode.focus();
			return;
		}

		const reqEmail = authRequestedEmail;
		// 현재 번호를 먼저 1 증가시키고, 증가한 값을 이번 요청에 저장합니다.
		const thisReq = ++requestVersion;

		emailAuthStatus = "verifying";
		authCodeMsg.removeClass("error success info").addClass("info").text("인증코드를 확인하고 있습니다");
		updateUI();

		$.ajax({
			url : contextPath + "/auth/email/checkCode",
			type : "POST",
			data :
				{
					memberEmail : reqEmail,
					authCode : code
				},
			dataType : "json",
			timeout : 15000, // 응답 대기 제한 15초. 인증 유효시간 180초와는 별개입니다.
			// HTTP/JSON 응답 수신 성공입니다. 실제 업무 성공 여부는 result === true로 확인합니다.
			success : function(result)
			{
				//이메일 변경이나 만료로 무효화된 응답은 무시
				if(thisReq !== requestVersion)
				{
					return;
				}

				if(getEmail() !== reqEmail)
				{
					resetAuth();
					emailMsg.removeClass("error success info").addClass("error").text("이메일이 변경되었습니다. 다시 인증해주세요");
					return;
				}

				if(Date.now() >= authExpiresAt)
				{
					expireAuth();
					return;
				}

				if(result === true)
				{
					stopTimer();
					emailAuthStatus = "verified";
					verifiedEmail = reqEmail;
					authExpiresAt = 0;
					resendAvailableAt = 0;
					authTimer.removeClass("error").text("");
					resendTimer.text("");
					emailMsg.removeClass("error success info").addClass("success").text("이메일 인증이 완료되었습니다");
					authCodeMsg.removeClass("error success info").addClass("info").text("다음 버튼을 눌러 진행해주세요");
				}else
				{
					//확인 실패시 유효시간 내 재입력 허용
					emailAuthStatus = "sent";
					authCodeMsg.removeClass("error success info").addClass("error").text("인증에 실패했습니다. 코드를 확인하거나 다시 발송해주세요");
				}
			},
			error : function()
			{
				if(thisReq !== requestVersion)
				{
					return;
				}

				if(Date.now() >= authExpiresAt)
				{
					expireAuth();
					return;
				}

				// 통신 실패가 기존코드 만료를 뜻하는것 은 아님
				emailAuthStatus = "sent";
				authCodeMsg.removeClass("error success info").addClass("error").text("확인 요청에 실패했습니다. 다시 시도해주세요");
			},
			// 성공/실패 후 공통 처리. 무효화된 요청이면 여기서도 아무 작업을 하지 않습니다.
			complete : function()
			{
				if(thisReq !== requestVersion)
				{
					return;
				}
				updateUI();
			}

		});
	});

    /*======================================================================
    7. 최초 화면 설정 및 외부에 공개할 함수
    ======================================================================*/
    updateUI();

    // 함수 자체를 객체에 담아 공개합니다. signup.js에서는 step1.valStep1()로 호출합니다.
    // return과 여는 중괄호는 같은 줄에 둡니다.
    return {
        valStep1 : valStep1,
        focusInvalid : focusInvalid
    };
}
