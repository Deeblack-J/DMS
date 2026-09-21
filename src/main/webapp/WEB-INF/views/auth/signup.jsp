<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
	<!-- CSS 공통 -->
	<link rel="stylesheet" href="${pageContext.request.contextPath}/resources/css/common/variables.css">
	<link rel="stylesheet" href="${pageContext.request.contextPath}/resources/css/common/reset.css">
	<link rel="stylesheet" href="${pageContext.request.contextPath}/resources/css/common/common.css">

	<!-- JS 공통 -->
	<script src="${pageContext.request.contextPath}/resources/js/lib/jquery-4.0.0.js" defer></script>
	<script>const contextPath = "${pageContext.request.contextPath}";</script>
	<script src="${pageContext.request.contextPath}/resources/js/common/common.js" defer></script>	
		
	<!-- CSS 개별 -->
	<link rel="stylesheet" href="${pageContext.request.contextPath}/resources/css/auth/signup.css">

	<!-- JS 개별 -->
	<script src="${pageContext.request.contextPath}/resources/js/auth/signup-step3.js" defer></script>
	<script src="${pageContext.request.contextPath}/resources/js/auth/signup-step2.js" defer></script>
	<script src="${pageContext.request.contextPath}/resources/js/auth/signup-step1.js" defer></script>
	<script src="${pageContext.request.contextPath}/resources/js/auth/signup.js" defer></script>
<title>IMS SignUp</title>
</head>
<body>
<div class="top-container">
	<div class="title">
		<a href="${pageContext.request.contextPath}/login" class="title-link">
			<img src="${pageContext.request.contextPath}/resources/img/logo.png" class="title-logo">
			<h1>재고관리시스템(IMS)</h1>
		</a>
		<h2>가입 요청</h2>
	</div>
	<form method="post" action="${pageContext.request.contextPath}/auth/signup" id="signupForm" class="signupForm">
	
		<!-- Step 1 : 이메일 인증 (email)-->
		<div class="signup-step step-email" id="stepEmail">
			<div class="input-email-group">
			
				<!-- 이메일주소 입력 -->
				<div class="input-email-item">
					<div class="input-item">
						<input type="text" id="emailId" name="emailId" placeholder=" ">
						<label for="emailId">이메일 아이디</label>
					</div>
					
					<span class="email-at">@</span>
					
					<div class="input-item">
						<input type="text" id="emailDomain" name="emailDomain" placeholder=" ">
						<label for="emailDomain">이메일 도메인</label>
					</div>
					
					<select id="emailDomainOpt" class="emailDomainOpt">
						<option value="">직접입력</option>
						<option value="gmail.com">gmail.com</option>
						<option value="naver.com">naver.com</option>
					</select>
				</div>
				
				<div id="emailMsg" class="field-msg emailMsg"></div>
				
				<div class="send-act-group">
					<button type="button" id="sendAuthCode" class="sendBtn">인증코드 발송</button>
				</div>
			</div>
			<div class="input-authCode-item">
				<div class="input-item">
					<input type="text" id="authCode" name="authCode" placeholder=" " maxlength="6" autocomplete="one-time-code">
					<label for="authCode">인증 코드</label>
					<div id="authCodeMsg" class="field-msg authCodeMsg"></div>
				</div>
				
				<div class="check-act-group">
					<button type="button" id="checkAuthCode" class="checkBtn">인증코드 확인</button>
				</div>
			</div>
		</div>
		
		<!-- Step 2 : 아이디, 비밀번호 (account) -->
		<div class="signup-step step-account" id="stepAccount">
			<div class="input-account-group">
				<div class="input-account-item">
				
					<!-- 아이디 -->
					<div class="input-item">
						<input type="text" id="memberId" name="memberId" placeholder=" ">
						<label for="memberId">아이디를 입력하세요</label>
						<div id="idMsg" class="field-msg idMsg"></div>
					</div>
					
					<!-- 비밀번호 -->					
					<div class="input-item">
						<input type="password" id="memberPw" name="memberPw" placeholder=" ">
						<label for="memberPw">비밀번호를 입력하세요</label>
						<button type="button" id="togglePw" class="toggle">
							<img src="${pageContext.request.contextPath}/resources/img/visible.png">
						</button>
						<div id="pwMsg" class="field-msg pwMsg"></div>
					</div>
					
					<!-- 비밀번호 재확인 -->
					<div class="input-item">
						<input type="password" id="recheckPw" name="recheckPw" placeholder=" ">
						<label for="recheckPw">비밀번호 재확인하세요</label>
						<button type="button" id="toggleRecheckPw" class="toggle">
							<img src="${pageContext.request.contextPath}/resources/img/visible.png">
						</button>
						<div id="recheckMsg" class="field-msg recheckMsg"></div>
					</div>
				</div>
			</div>		
		</div>
		
		<!-- Step 3 : 이름, 휴대폰, 소속부서 (profile) -->
		<div class="signup-step step-profile" id="stepProfile">
			<div class="input-profile-group">
				<div class="input-profile-item">
					<!-- 이름 -->
					<div class="input-item">
						<input type="text" id="memberName" name="memberName" placeholder=" ">
						<label for="memberName">이름을 입력하세요</label>
						<div id="nameMsg" class="field-msg nameMsg"></div>
					</div>
					
					<!-- 휴대폰 -->
					<div class="input-item">
						<input type="tel" id="memberMobile" name="memberMobile" inputmode="numeric" autocomplete="tel-national" placeholder=" ">
						<label for="memberMobile">휴대폰번호(숫자만)를 입력하세요</label>
						<div id="mobileMsg" class="field-msg mobileMsg"></div>
					</div>
					
					<!-- 소속팀(선택) -->
					<!--
						HR : Human Resource
						IC : Inventory Control 
						SA : Sales Administration
					-->
					<div class="input-item">
						<select class="memberDept" id="memberDeptOpt" name="memberDept">
							<option value="">소속부서(선택사항)</option>
							<option value="HR">인사관리팀</option>
							<option value="IC">재고관리팀</option>
							<option value="SA">영업관리팀</option>
						</select>
					</div>
				</div>
			</div>
		</div>
		<!-- 모든 step 이 공유하는 이동 버튼 -->
		<div class="step-actions">
			<button type="button" class="prevBtn" id="prev">이전</button>
			<button type="button" class="nextBtn" id="next">다음</button>
			<button type="submit" class="signupBtn" id="signup">가입 요청</button>
		</div>
	</form>
</div>
</body>
</html>