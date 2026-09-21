$(function(){
	/*======================================================================
		1. DOM 요소 캐싱(DOM Elements)
	======================================================================*/	
	//공통 버튼 DOM 요소
	const prev = $("#prev");
	const next = $("#next");
	const signup = $("#signup");
	const signupForm = $("#signupForm");
	
	// 각 단계 진입 시 포커스를 받을 입력칸
	const ipEmailId = $("#emailId");
	const ipId = $("#memberId");
	const ipName = $("#memberName");
	
	//step 1 : 이메일 인증 화면
	const stepEmail = $("#stepEmail");
	//step 2 : 아이디, 비밀번호 입력 화면
	const stepAccount = $("#stepAccount");
	//step 3 : 기본 프로필 입력 화면
	const stepProfile = $("#stepProfile");
	
	//step 기본값
	let currentStep = 1;
	
	//step 1,2,3초기화
	// 반환 받은 객체로 Step1,2,3의 검증 함수를 호출
	const step1 = createSignupStep1();
	const step2 = createSignupStep2();
	const step3 = createSignupStep3();
	
	/*======================================================================
		2. Events
	======================================================================*/	
	showStep();
	next.on("click", function(){
		if(currentStep === 1)
		{
			if(step1.valStep1() === false)
			{
				step1.focusInvalid();
				return;
			}
			currentStep = 2;
		}else if(currentStep === 2)
		{
			if(step2.valStep2() === false)
			{
				step2.focusInvalid();
				return;
			}
			currentStep = 3;
		}
		showStep();
	});
	
	prev.on("click", function(){
		if(currentStep === 2) currentStep = 1;
		else if(currentStep === 3) currentStep = 2;
		showStep();
	});		
	
	signupForm.on("submit", function(e){
		if(currentStep !== 3)
		{
			e.preventDefault();
			return;
		}
		if(step1.valStep1() === false)
		{
			e.preventDefault();
			currentStep = 1;
			showStep(false);
			step1.focusInvalid();
			return;
		}
		if(step2.valStep2() === false)
		{
			e.preventDefault();
			currentStep = 2;
			showStep(false);
			step2.focusInvalid();
			return;
		}
		if(step3.valStep3() === false)
		{
			e.preventDefault();
			currentStep = 3;
			showStep(false);
			step3.focusInvalid();
			return;
		}
	});
	
	/*======================================================================
		3. Function
	======================================================================*/
	// 인자를 생략하면 첫 입력칸에 포커스합니다.
	// false를 전달하면 화면만 표시하고, 오류 포커스는 별도로 처리합니다.	
	function showStep(focusFirst = true){
		switch(currentStep)
		{
			case 1 :
				//Step 1 표시
				stepEmail.prop("hidden", false);
				stepAccount.prop("hidden", true);
				stepProfile.prop("hidden", true);
				//다음 버튼만 표시
				prev.prop("hidden", true);
				next.prop("hidden", false);
				signup.prop("hidden", true);
				// 화면을 보여준 뒤 이메일 입력칸으로 이동
            	if(focusFirst)
            	{
					ipEmailId.focus();
				}
				break;
			
			case 2 :
				//Step 2 표시
				stepEmail.prop("hidden", true);
				stepAccount.prop("hidden", false);
				stepProfile.prop("hidden", true);
				//이전, 다음 버튼만 표시
				prev.prop("hidden", false);
				next.prop("hidden", false);
				signup.prop("hidden", true);
				// 아이디 입력칸으로 이동
				if(focusFirst)
				{
					ipId.focus();
				}
				break;
			
			case 3 :
				//Step 3 표시
				stepEmail.prop("hidden", true);
				stepAccount.prop("hidden", true);
				stepProfile.prop("hidden",  false);
				//이전, 가입 요청 버튼만 표시
				prev.prop("hidden", false);
				next.prop("hidden", true);
				signup.prop("hidden", false);
				// 이름 입력칸으로 이동
				if(focusFirst)
				{
					ipName.focus();
				}
				break;
		}
	}	
});