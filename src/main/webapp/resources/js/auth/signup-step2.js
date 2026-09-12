// signup.js의 DOM 준비 콜백에서 한 번 호출합니다.
// const step2 = createSignupStep2();
// 호출 시 DOM 캐싱과 이벤트 등록을 수행합니다.
// 내부 함수는 선언만으로 실행되지 않고, 이벤트나 다른 함수에서 호출할 때 실행됩니다.
// 마지막에 반환한 객체를 통해 step2.valStep2()를 사용할 수 있습니다.
function createSignupStep2(){
	/*======================================================================
	// 메시지 표시 시 error/success/info 클래스를 교체합니다. 색상은 signup.css에서 관리합니다.
	1. DOM 요소 캐싱 및 상태
	======================================================================*/
	// 입력칸
	const ipId = $("#memberId");	
	const ipPw = $("#memberPw");
    const ipRecheckPw = $("#recheckPw");
	
	 // 안내 메시지
    const idMsg = $("#idMsg");
    const pwMsg = $("#pwMsg");
    const recheckMsg = $("#recheckMsg");

	// 비밀번호 표시·숨김 버튼
    const togglePw = $("#togglePw");
    const toggleRecheckPw = $("#toggleRecheckPw");
	
	// 각 버튼 내부의 이미지
    const togglePwImg = togglePw.find("img");
    const toggleRecheckPwImg = toggleRecheckPw.find("img");
    
	/*======================================================================
    2. 정규식 및 중복검사 상태
    ======================================================================*/
    // 영문 소문자와 숫자만 허용, 5~10자
	const idRegex = /^[a-z0-9]{5,10}$/;
	
	// 영문자, 숫자, ASCII 특수문자를 각각 1개 이상 포함
	// 전체 6~15자, 공백 불가
	const pwRegex = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[!-\/:-@\[-`{-~])[!-~]{6,15}$/;
	
	// 최근 단계 검증에서 오류가 발생한 입력칸
	let invalidInput = null;
	
    // 아이디 중복검사 상태
    // idle : 검사전, checking : 검사중, available : 사용가능, duplicate : 중복, error : 요청 실패
    let idCheckStatus = "idle";
    
    // 현재 검사 중이거나 검사 결과에 해당하는 아이디
    // 사용 가능 여부는 idCheckStatus와 함께 판단
    let checkedMemberId = "";
    
    // 현재 유효한 작업의 번호, 아이디 수정 또는 새 검사 요청 때 증가합니다.
    // 이전 요청의 늦은 응답을 무시하는 데 사용합니다.
	let idRequestVersion = 0;
	
    /*======================================================================
    3. Function
    ======================================================================*/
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
    
    // 아이디 형식만 검사합니다. 서버 중복검사는 하지 않습니다.
    // 조건에 맞으면 true, 맞지 않으면 안내 후 false를 반환합니다.
    function valId()
    {
		const id = ipId.val();
		if(!idRegex.test(id))
		{
			idMsg.removeClass("error success info").addClass("error").text("아이디는 영문소문자와 숫자로 5~10자를 입력하세요");
			return false;
		}
		return true;
	}
	
	// 비밀번호 형식 검사
	function valPw()
	{
		const pw = ipPw.val();
		if(!pwRegex.test(pw))
		{
			pwMsg.removeClass("error success info").addClass("error").text("비밀번호는 영문자, 숫자, 특수문자 각 1개 이상 포함 6~15자를 입력하세요")
			return false;
		}
		pwMsg.removeClass("error success info").text("");
		return true;
	}
	
	function recheckValPw()
	{
		const pw = ipPw.val();
		const rPw = ipRecheckPw.val();
		if(rPw === "")
		{
			recheckMsg.removeClass("error success info").addClass("error").text("비밀번호를 다시 입력해 주세요");
			return false;
		}
		if(pw != rPw)
		{
			recheckMsg.removeClass("error success info").addClass("error").text("비밀번호가 일치하지 않습니다");
			return false;
		}
		recheckMsg.removeClass("error success info").text("");
		return true;
	}	
	
	// 전달받은 입력칸과 이미지만 변경하는 공통 함수입니다.
    // input과 img에는 문자열이 아니라 jQuery 객체가 전달됩니다
	function togglePassword(input, img)
	{
	    if (input.attr("type") === "password")
	    {
	        input.attr("type", "text");
	        img.attr("src", contextPath + "/resources/img/notVisible.png");
	    }else
	    {
	        input.attr("type", "password");
	        img.attr("src", contextPath + "/resources/img/visible.png");
	    }
	}
	
	// Step 2의 전체 통과 여부를 판단합니다.
    // signup.js에서 다음 단계 이동 및 최종 제출 전에 호출합니다.
    // 검사에 실패하면 즉시 false를 반환하여 이후 검사는 진행하지 않습니다
    function valStep2()
    {
		invalidInput = null;
		// 1. 아이디 형식 검사
		if(!valId())
		{
			invalidInput = ipId;
			return false;
		}
		// 2. 중복검사가 아직 끝나지 않았다면 이동을 막습니다.
		if(idCheckStatus === "checking")
		{
			idMsg.removeClass("error success info").addClass("info").text("아이디 중복검사 중입니다. 잠시기다려주세요");
			invalidInput = ipId;
			return false;
		}
		
		// 3. 사용 가능 판정과 현재 입력값의 일치 여부를 함께 확인합니다.
		if(idCheckStatus !== "available" || checkedMemberId !== ipId.val())
		{
			idMsg.removeClass("error success info").addClass("error").text("현재 아이디의 중복검사를 통과해야 합니다");
			invalidInput = ipId;
			return false;			
		}
		// 4. 비밀번호 형식 검사
		if(!valPw())
		{
			invalidInput = ipPw;
			return false;
		}
		// 5. 비밀번호 재확인 검사
		if(!recheckValPw())
		{
			invalidInput = ipRecheckPw;
			return false;
		}
		return true;
	}
	
    // 아이디 수정 시 이전 중복검사 결과를 초기화합니다.
    // 사용자가 입력한 아이디 자체는 지우지 않습니다.
	function resetIdCheck()
	{
		// 이전 요청이 나중에 응답해도 적용되지 않도록 번호를 바꿉니다.
        // 서버 요청 자체를 취소하는 것은 아닙니다.
		idRequestVersion++;
		idCheckStatus = "idle";
		checkedMemberId = "";
		idMsg.removeClass("error success info").text("");
	}
	
    /*======================================================================
    4. Events
    ======================================================================*/
    // 입력 또는 붙여넣기 등으로 아이디가 바뀌면 기존 판정을 무효화합니다.
    ipId.on("input", function(){
		resetIdCheck();
	});
	
	// 입력칸에서 포커스가 벗어나면 중복검사를 시작합니다
	ipId.on("blur", function(){
		const originalId = ipId.val();
	    const trimmedId = originalId.trim();
	
	    if(originalId !== trimmedId)
	    {
	        ipId.val(trimmedId);
	        resetIdCheck();
	    }
		
		// 형식이 잘못됐으면 서버 요청까지 진행하지 않습니다.
		if(!valId()) return;
		
		//형식 검사와 서버요청에 동일한 입력값을 사용
		const id = ipId.val();
		
		// 같은 아이디를 검사 중이거나 이미 사용 가능 판정을 받았다면
        // 포커스를 다시 옮겨도 불필요한 요청을 보내지 않습니다.
        // duplicate 또는 error 상태라면 다시 요청할 수 있습니다.
		if(checkedMemberId === id)
		{
			if(idCheckStatus === "checking" || idCheckStatus === "available") return;
		}
		
		// ++가 앞에 있으므로 번호를 먼저 증가시킨 뒤 thisReq에 복사합니다.
        // 이후 idRequestVersion이 바뀌어도 이번 요청의 thisReq는 그대로입니다
		const thisReq = ++idRequestVersion;
		
		// 검사 대상과 진행 상황을 기록한 뒤 요청합니다.
		checkedMemberId = id;
		idCheckStatus = "checking";
		idMsg.removeClass("error success info").addClass("info").text("아이디 중복을 확인하고 있습니다");
		
		$.ajax({
			url : contextPath + "/auth/idCheck",
			type : "POST",
			data :
				{
					memberId : id
				},
			dataType : "json",
			timeout : 15000,
			success : function(result)
			{
				// 요청 번호가 오래됐거나 현재 입력값이 달라졌다면 무시합니다.
                // 늦게 도착한 응답이 새 아이디의 상태를 덮어쓰지 않도록 합니다.
				if(thisReq !== idRequestVersion || ipId.val() !== id) return;
				
				if(result === true)
				{
					idMsg.removeClass("error success info").addClass("success").text("사용가능한 아이디 입니다");
					idCheckStatus = "available";
				}else if(result === false)
				{
					idMsg.removeClass("error success info").addClass("error").text("중복된 아이디 입니다");
					idCheckStatus = "duplicate";
				}else
				{
					idCheckStatus = "error";
					idMsg.removeClass("error success info").addClass("error").text("검사 결과를 확인할 수 없습니다");
				}
			},
			// 통신 오류, 제한시간 초과, JSON 해석 실패 등에서 실행됩니다.
			error : function()
			{
				// 이전 요청의 실패도 현재 상태를 덮어쓰면 안 됩니다.
				if(thisReq !== idRequestVersion || ipId.val() !== id) return;
				
				idMsg.removeClass("error success info").addClass("error").text("중복검사에 실패했습니다. 다시 시도해주세요");
				idCheckStatus = "error";
			}
		});
	});
	
	// 비밀번호를 수정하는 동안 이전 오류 메시지를 지웁니다.
	ipPw.on("input", function(){
		pwMsg.removeClass("error success info").text("");
		recheckMsg.removeClass("error success info").text("");
		
		// 재확인 입력 후 원래 비밀번호를 수정할 수 있으므로,
        // 재확인 값이 있다면 두 값의 일치 여부를 다시 검사합니다.
		if(ipRecheckPw.val() !== "") recheckValPw();
	});
	
	// 비밀번호 입력칸에서 벗어날 때 형식을 검사합니다
	ipPw.on("blur", function(){
		valPw();
	})
	
	 // 재확인 입력 중에는 기존 안내를 지우고,
    // 입력칸에서 벗어날 때 일치 여부를 검사합니다.
	ipRecheckPw.on("input", function(){
		recheckMsg.removeClass("error success info").text("");
	})
	ipRecheckPw.on("blur", function(){
		recheckValPw();
	})
    
    //비밀번호 표시,숨김
    togglePw.on("click",function(){
		togglePassword(ipPw, togglePwImg);
	})
    //비밀번호 재확인 표시,숨김
    toggleRecheckPw.on("click",function(){
		togglePassword(ipRecheckPw, toggleRecheckPwImg);
	})
 	/*======================================================================
    5. 외부에 공개할 함수
    ======================================================================*/
    // 왼쪽 valStep2: 반환 객체의 속성 이름
    // 오른쪽 valStep2: 위에서 선언한 함수 자체
    // valStep2()처럼 괄호를 붙이지 않으므로 지금 실행하지 않습니다.
    // signup.js에서 step2.valStep2()로 호출할 때 실행됩니다.
    return {
        valStep2 : valStep2,
        focusInvalid : focusInvalid
    };
}