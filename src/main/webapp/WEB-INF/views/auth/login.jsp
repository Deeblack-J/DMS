<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<!DOCTYPE html>
<html>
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
	<link rel="stylesheet" href="${pageContext.request.contextPath}/resources/css/auth/login.css">

	<!-- JS 개별 -->
	<script src="${pageContext.request.contextPath}/resources/js/auth/login.js" defer></script>
<title>IMS Login</title>
</head>
<body>
<div class="top-container">
	<div class="title">
		<a href="${pageContext.request.contextPath}/login" class="title-link">
			<img src="${pageContext.request.contextPath}/resources/img/logo.png" class="title-logo">
			<h1>재고관리시스템(IMS)</h1>
		</a>
		<h2>Welcome IMS</h2>
	</div>
	<div class="input-container">
		<form method="post" action="${pageContext.request.contextPath}/doLogin" id="loginForm" class="loginForm">
			<div class="input-group">
				<div class="input-item">
					<input type="text" id="memberId" name="memberId" autocomplete="username" placeholder=" ">
					<label for="memberId">아이디를 입력하세요</label>
					<div class="field-msg idMsg" id="idMsg"></div>
				</div>
				<div class="input-item">
					<input type="password" class="memberPw" id="memberPw" name="memberPw" autocomplete="current-password" placeholder=" ">
					<label for="memberPw">비밀번호를 입력하세요</label>
					<button type="button" id="toggle" class="toggle">
						<img src="${pageContext.request.contextPath}/resources/img/visible.png">
					</button>
					<div class="field-msg pwMsg" id="pwMsg"></div>					
				</div>
			</div>
			<div class="login-act-group">
				<button type="submit" class="loginBtn">로그인</button>
				<div class="field-msg loginMsg" id="loginMsg">${loginMsg}</div>
			</div>
		</form>
	</div>
	<div class="link-group">
		<a href="${pageContext.request.contextPath}/signup" class="signup-link">가입요청</a>
		<a href="${pageContext.request.contextPath}/findId" class="findId-link">아이디찾기</a>
		<a href="${pageContext.request.contextPath}/findPw" class="findPw-link">비밀번호찾기</a>
	</div>
</div>
</body>
</html>