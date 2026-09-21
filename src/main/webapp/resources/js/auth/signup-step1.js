// signup.js에서 한 번 호출
function createSignupStep1()
{
    /* =========================================================
       1. 화면 요소
    ========================================================= */
    // 입력칸과 선택창
    const emailId = $("#emailId");
    const emailDomain = $("#emailDomain");
    const emailDomainOpt = $("#emailDomainOpt");
    const authCode = $("#authCode");

    // 안내 메시지
    const emailMsg = $("#emailMsg");
    const authCodeMsg = $("#authCodeMsg");

    // 버튼
    const sendBtn = $("#sendAuthCode");
    const checkBtn = $("#checkAuthCode");

    /* =========================================================
       2. 검사 기준과 필요한 값
    ========================================================= */
    // 공백 없이 아이디@도메인.확장자
    const emailRegex = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;

    let isRequesting = false; // 서버 응답을 기다리는 중인지
    let isCompleted = false;  // 이메일 인증을 완료했는지

    let sentEmail = "";       // 인증코드를 발송한 이메일

    const RESEND_SEC = 30;    // 재발송 대기시간
    let resendAt = 0;         // 재발송 가능한 시각

    let invalidInput = null; // 검사 실패 후 이동할 입력칸

    /* =========================================================
       3. 처음 화면 설정
    ========================================================= */
    // 첫 입력칸 선택은 signup.js의 showStep()에서 처리
    resetAuth();

    /* =========================================================
       4. 이벤트
    ========================================================= */
    // 이메일 수정 시 이전 인증정보 초기화
    emailId.add(emailDomain).on("input", function(){
        resetAuth();
    });

    // 입력을 마치면 양끝 공백 제거
    emailId.add(emailDomain).on("blur", function(){
        makeTrim($(this));
    });

    // 이메일 도메인 선택
    emailDomainOpt.on("change", function(){
        const selectedDomain = emailDomainOpt.val();

        emailDomain.val(selectedDomain);
        resetAuth();

        if(selectedDomain === "")
        {
            emailDomain.focus();
        }
    });

    // 인증코드 발송
    sendBtn.on("click", function(){
        if(isRequesting) return;
        if(isCompleted) return;

        if(Date.now() < resendAt)
        {
            showMsg(emailMsg, "info", "재발송은 마지막 발송 후 30초가 지나면 가능합니다");
            return;
        }

        if(!valEmail())
        {
            focusInvalid();
            return;
        }

        const email = getEmail(emailId, emailDomain);

        // 재발송 시 이전 인증정보도 초기화
        resetAuth();

        isRequesting = true;
        updateUI();

        showMsg(emailMsg, "info", "인증코드를 발송하고 있습니다");

        $.ajax({
            url : contextPath + "/auth/email/sendCode",
            type : "POST",
            data :
            	{
                	memberEmail : email
            	},
            dataType : "json",
            timeout : 15000,
            success : function(result)
            {
                // 요청 당시 이메일과 현재 이메일이 같은지 확인
                if(getEmail(emailId, emailDomain) !== email)
                {
                    resetAuth();
                    showMsg(emailMsg, "error", "이메일이 변경되었습니다. 인증코드를 다시 발송해주세요");
                    return;
                }
                if(result === true)
                {
                    sentEmail = email;
                    resendAt = Date.now() + RESEND_SEC * 1000;
                    showMsg(emailMsg, "success", "인증코드를 발송했습니다. 5분 이내에 인증을 완료해주세요");
                }else
                {
                    showMsg(emailMsg, "error", "인증코드 발송에 실패했습니다");
                }
            },
            error : function()
            {
                showMsg(emailMsg, "error", "발송 결과를 확인하지 못했습니다. 잠시 후 다시 시도해주세요");
            },
            complete : function()
            {
                isRequesting = false;
                updateUI();

                // 발송에 성공했다면 입력칸을 연 뒤 이동
                if(sentEmail !== "")
                {
                    authCode.focus();
                }
            }
        });
    });

    // 인증코드 수정 시 이전 안내 제거
    authCode.on("input", function(){
        showMsg(authCodeMsg, "", "");
    });

    authCode.on("blur", function(){
        makeTrim(authCode);
    });

    // 인증코드 확인
    checkBtn.on("click", function(){
        if(isRequesting) return;
        if(isCompleted) return;

        if(sentEmail === "")
        {
            showMsg(authCodeMsg, "error", "먼저 인증코드를 발송해주세요");
            return;
        }

        const email = getEmail(emailId, emailDomain);

        if(email !== sentEmail)
        {
            resetAuth();
            showMsg(emailMsg, "error", "이메일이 변경되었습니다. 인증코드를 다시 발송해주세요");
            return;
        }

        if(!valCode())
        {
            focusInvalid();
            return;
        }

        const code = authCode.val();

        isRequesting = true;
        updateUI();

        showMsg(authCodeMsg, "info", "인증코드를 확인하고 있습니다");

        $.ajax({
            url : contextPath + "/auth/email/checkCode",
            type : "POST",
            data :
            	{
	                memberEmail : email,
	                authCode : code
           		},
            dataType : "json",
            timeout : 15000,
            success : function(result)
            {
                // 현재 입력값과 저장된 발송정보를 함께 확인
                if(getEmail(emailId, emailDomain) !== email || sentEmail !== email)
                {
                    resetAuth();
                    showMsg(emailMsg, "error", "이메일이 변경되었습니다. 다시 인증해주세요");
                    return;
                }

                if(result === true)
                {
                    isCompleted = true;

                    showMsg(emailMsg, "success", "이메일 인증이 완료되었습니다");
                    showMsg(authCodeMsg, "info", "다음 버튼을 눌러 진행해주세요");
                }else
                {
                    showMsg(authCodeMsg, "error", "인증코드가 일치하지 않거나 만료되었습니다. 확인 후 다시 시도해주세요");
                }
            },
            error : function()
            {
                showMsg(authCodeMsg, "error", "인증 결과를 확인하지 못했습니다. 다시 시도해주세요");
            },
            complete : function()
            {
                isRequesting = false;
                updateUI();
            }
        });
    });

    /* =========================================================
       5. 함수
    ========================================================= */
    // 이전 인증정보 초기화
    function resetAuth()
    {
        sentEmail = "";
        isCompleted = false;
        invalidInput = null;

        authCode.val("");

        showMsg(emailMsg, "", "");
        showMsg(authCodeMsg, "", "");

        // 재발송 대기시간은 유지
        // 진행 중인 요청도 끝날 때까지 유지
        updateUI();
    }

    // 현재 상태에 맞게 입력칸과 버튼 설정
    function updateUI()
    {
        // 이메일은 요청 중에만 수정 불가
        emailId.prop("readonly", isRequesting);
        emailDomainOpt.prop("disabled", isRequesting);

        if(isRequesting || emailDomainOpt.val() !== "")
        {
            emailDomain.prop("readonly", true);
        }else
        {
            emailDomain.prop("readonly", false);
        }

        // 요청 중이거나 인증 완료 상태라면 발송 불가
        sendBtn.prop("disabled", isRequesting || isCompleted);

        // 요청 중, 인증 완료, 발송 전에는 코드 입력과 확인 불가
        if(isRequesting || isCompleted || sentEmail === "")
        {
            authCode.prop("disabled", true);
            checkBtn.prop("disabled", true);
        }else
        {
            authCode.prop("disabled", false);
            checkBtn.prop("disabled", false);
        }
    }

    // 이메일 형식 검사
    function valEmail()
    {
        invalidInput = null;

        makeTrim(emailId);
        makeTrim(emailDomain);

        if(emailId.val() === "")
        {
            showMsg(emailMsg, "error", "이메일 아이디를 입력해주세요");
            invalidInput = emailId;
            return false;
        }

        if(/[\s@]/.test(emailId.val()))
        {
            showMsg(emailMsg, "error", "이메일 아이디에 공백이나 @를 입력할 수 없습니다");
            invalidInput = emailId;
            return false;
        }

        if(emailDomain.val() === "")
        {
            showMsg(emailMsg, "error", "이메일 도메인을 입력해주세요");
            invalidInput = emailDomain;
            return false;
        }

        const email = getEmail(emailId, emailDomain);

        if(!emailRegex.test(email))
        {
            showMsg(emailMsg, "error", "공백 없이 올바른 이메일을 입력해주세요");
            invalidInput = emailDomain;
            return false;
        }

        showMsg(emailMsg, "", "");
        return true;
    }

    // 인증코드 입력 여부와 길이 검사
    function valCode()
    {
        invalidInput = null;
        makeTrim(authCode);

        const code = authCode.val();

        if(code === "")
        {
            showMsg(authCodeMsg, "error", "인증코드를 입력해주세요");
            invalidInput = authCode;
            return false;
        }

        if(code.length !== 6)
        {
            showMsg(authCodeMsg, "error", "인증코드 6자리를 입력해주세요");
            invalidInput = authCode;
            return false;
        }

        showMsg(authCodeMsg, "", "");
        return true;
    }

    // 다음 단계로 이동하거나 가입할 수 있는지 검사
    function valStep1()
    {
        invalidInput = null;

        if(isRequesting)
        {
            showMsg(emailMsg, "info", "이메일 인증을 처리하고 있습니다. 잠시 기다려주세요");
            return false;
        }

        if(!valEmail()) return false;

        const email = getEmail(emailId, emailDomain);

        // 발송했던 이메일이 달라졌다면 이전 인증 해제
        if(sentEmail !== "" && email !== sentEmail)
        {
            resetAuth();
        }

        if(isCompleted && sentEmail === email)
        {
            showMsg(emailMsg, "success", "이메일 인증이 완료되었습니다");
            return true;
        }

        if(sentEmail === "")
        {
            showMsg(emailMsg, "info", "인증코드를 발송하여 이메일 인증을 진행해주세요");
            invalidInput = sendBtn;
        }else
        {
            showMsg(authCodeMsg, "info", "인증코드를 입력하고 인증을 완료해주세요");
            invalidInput = authCode;
        }

        return false;
    }

    // 검사에 실패한 입력칸이나 버튼으로 이동
    function focusInvalid()
    {
        if(invalidInput === null) return;

        if(invalidInput.is(":visible") && !invalidInput.prop("disabled"))
        {
            invalidInput.focus();
        }
    }

    // signup.js에서 사용할 함수
    return { valStep1 : valStep1, focusInvalid : focusInvalid};
}