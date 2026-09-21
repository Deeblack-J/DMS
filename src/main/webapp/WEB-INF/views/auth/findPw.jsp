<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
	<!-- CSS 공통 -->
	<link rel="stylesheet" href="${pageContext.request.contextPath}/resources/css/common/variables.css">
	<link rel="stylesheet" href="${pageContext.request.contextPath}/resources/css/common/reset.css">
	<link rel="stylesheet" href="${pageContext.request.contextPath}/resources/css/common/common.css">

	<!-- CSS 개별 -->
	<link rel="stylesheet" href="${pageContext.request.contextPath}/resources/css/auth/findPw.css">
	
	<!-- JS 공통 -->
	<script src="${pageContext.request.contextPath}/resources/js/lib/jquery-4.0.0.js" defer></script>
	<script>const contextPath = "${pageContext.request.contextPath}";</script>
	<script src="${pageContext.request.contextPath}/resources/js/common/common.js" defer></script>
	<!-- JS 개별 -->
	<script src="${pageContext.request.contextPath}/resources/js/auth/findPw.js" defer></script>
<title>IMS Find PW</title>
</head>
<body>
<div class="top-container">
	<div class="title">
		<a href="${pageContext.request.contextPath}/login" class="title-link">
			<img src="${pageContext.request.contextPath}/resources/img/logo.png" class="title-logo">
			<h1>재고관리시스템(IMS)</h1>
		</a>
		<h2>비밀번호 찾기</h2>	
	</div>
	<div class="input-group">
		<div class="input-item">
			<input type="text" id="memberId" name="memberId" placeholder=" ">
			<label for="memberId">아이디</label>
			<div id="idMsg" class="field-msg idMsg"></div>
		</div>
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
	<!-- 이메일 msg 표출 -->
	<div id="emailMsg" class="field-msg emailMsg"></div>
	<div class="send-act-group">
		<button type="button" id="sendAuthCode" class="sendBtn">인증코드 발송</button>
	</div>
	
	<div class="input-authCode-item">
		<div class="input-item">
			<input type="text" id="authCode" name="authCode" placeholder=" " inputmode="numeric" maxlength="6" autocomplete="one-time-code">
			<label for="authCode">인증 코드</label>
			<div id="authCodeMsg" class="field-msg authCodeMsg"></div>
		</div>
		
		<div class="check-act-group">
			<button type="button" id="checkAuthCode" class="checkBtn">인증코드 확인</button>
		</div>
	</div>
	<div class="link-group">
		<a href="${pageContext.request.contextPath}/login" class="login-link">로그인</a>
		<a href="${pageContext.request.contextPath}/findId" class="findId-link">아이디 찾기</a>
		<a href="${pageContext.request.contextPath}/signup" class="signup-link">가입 요청</a>
	</div>
</div>
</body>
</html>