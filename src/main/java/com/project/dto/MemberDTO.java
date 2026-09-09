package com.project.dto;

public class MemberDTO
{
	private String userid;
	private String userpw;
	private String userName;
	private String email;
	private String createDt;
	
	public MemberDTO() {}
	
	public MemberDTO(String userid, String userpw, String userName, String email, String createDt)
	{
		this.userid = userid;
		this.userpw = userpw;
		this.userName = userName;
		this.email = email;
		this.createDt = createDt;
	}
	
	public String getUserid()		 {return userid;}
	public String getUserpw()		 {return userpw;}
	public String getUserName()		 {return userName;}
	public String getEmail()		 {return email;}
	public String getCreateDt()		 {return createDt;}
	
	public void setUserid(String userid) 		{this.userid = userid;}
	public void setUserpw(String userpw) 		{this.userpw = userpw;}
	public void setUserName(String userName) 	{this.userName = userName;}
	public void setEmail(String email) 			{this.email = email;}
	public void setCreateDt(String createDt) 	{this.createDt = createDt;}
	
}
