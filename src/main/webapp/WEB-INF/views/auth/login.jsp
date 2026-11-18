<%@ page language="java" contentType="text/html; charset=UTF-8"
    pageEncoding="UTF-8"%>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core"%>
<!DOCTYPE html>
<html lang="ko">
<head>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	
	<title>DMS 로그인</title>
	
	<link rel="stylesheet" href="${pageContext.request.contextPath}/resources/css/auth/auth.css">

		
	<script src="${pageContext.request.contextPath}/webjars/jquery/3.7.1/jquery.min.js" defer></script>
	<script src="${pageContext.request.contextPath}/resources/js/auth/login.js" defer></script>
</head>
<body>
	<main class="logMain">
		<section class="loginCard">
			<!-- 서비스 제목 -->
			<header class="titleContainer">
				<h1 class="title">DMS</h1>
				<p class="titleDetail">Dealer Management System</p>
			</header>
			
			<form method="post" action="${pageContext.request.contextPath}/auth/reqLog" id="loginForm">
				<div class="content">
					<!-- 지점ID 저장 여부 -->
					<label class="saveBranch" for="saveBranchId">
						<input type="checkbox" id="saveBranchId" name="saveBranchId" value="Y" ${saveBranchId ? 'checked' : ''}><span>지점ID 저장</span>
					</label>
					
					<!-- 지점ID -->
					<div class="ipField">
						<input type="text" id="branchId" name="branchId" placeholder=" " value="<c:out value='${branchId}'/>">
						<label class="floatingLabel" for="branchId">
							지점ID를 입력해주세요
						</label>
					</div>
					
					<!-- 아이디 -->
					<div class="ipField">
						<input type="text" id="staffId" name="staffId" placeholder=" " value="<c:out value='${staffId}'/>">
						<label class="floatingLabel" for="staffId">
							아이디를 입력해주세요
						</label>
					</div>
					
					<!-- 비밀번호 -->
					<div class="ipField pwField">
						<input type="password" id="staffPw" name="staffPw" placeholder=" ">
						<label class="floatingLabel" for="staffPw">
							비밀번호를 입력해주세요
						</label>
						<button type="button" class="pwToggle" id="pwToggle">
							<img src="${pageContext.request.contextPath}/resources/img/eye-off.svg" id="pwToggleImg" alt="비밀번호 표시">
						</button>
					</div>
				</div>
			
				<!-- errorMsg -->
				<div class="vwMsg" id="vwMsg" data-error-code="${errorCode}"></div>
				<button type="submit" class="reqBtn" id="reqBtn">로그인</button>
			</form>
			
			<!-- 아이디/비밀번호 찾기 -->
			<nav class="linkGroup">
				<a href="${pageContext.request.contextPath}/auth/findId" class="aLink">아이디 찾기</a>
				<a href="${pageContext.request.contextPath}/auth/findPw" class="bLink">비밀번호 찾기</a>
			</nav>
			
			<!-- 가입 요청/조회 -->
			<nav class="btnGroup">
				<a href="${pageContext.request.contextPath}/auth/signupAuth" class="aBtn">가입요청</a>
				<a href="${pageContext.request.contextPath}/auth/signupLookupAuth" class="aBtn">가입요청 조회</a>
			</nav>
		</section>
	</main>
</body>
</html>