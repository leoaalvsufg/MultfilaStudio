function OnInit()
{
	TranslatePage();
	if (typeof MultfilaTranslate === "function")
		MultfilaTranslate();
	
	RequestProfile();
}

function HandleStudio(pVal)
{
	let strCmd=pVal['command'];
	//alert(strCmd);
	
	if(strCmd=='response_userguide_profile')
	{
		m_ProfileItem=pVal['response'];
		SortUI();
		PreselectMultfilaFilaments();
		InstallNetworkPlugin();
	}
}

// Multfila Studio: check every Multfila filament compatible with the chosen printers the first
// time this page is shown in the wizard session. The user can still uncheck them or pick others;
// coming back to this page (Back/Next) keeps the user's choice instead of checking them again.
var MULTFILA_PRESELECT_KEY = "multfila_wizard_preselect_done";

function PreselectMultfilaFilaments()
{
	let multfilaInputs = $("#ItemBlockArea .MItem.MultfilaItem input");
	if (multfilaInputs.length == 0)
		return;

	$("#MultfilaPreselectNotice").show();

	let alreadyDone = false;
	try { alreadyDone = window.sessionStorage.getItem(MULTFILA_PRESELECT_KEY) == "1"; } catch (e) {}
	if (alreadyDone)
		return;

	multfilaInputs.prop("checked", true);
	try { window.sessionStorage.setItem(MULTFILA_PRESELECT_KEY, "1"); } catch (e) {}

	UpdateStats();
}

function InstallNetworkPlugin()
{
	if(m_ProfileItem["network_plugin_install"]!='1' || (m_ProfileItem["network_plugin_install"]=='1' && m_ProfileItem["network_plugin_compability"]=='0') )
	{
		$("#AcceptBtn").hide();
		$("#GotoNetPluginBtn").show();
	}
}

function ReturnPreviewPage()
{
	let nMode=m_ProfileItem["model"].length;
	
	if( nMode==1)
		document.location.href="../1/index.html";
	else
		document.location.href="../21/index.html";	
}

function GotoNetPluginPage()
{
	let bRet=ResponseFilamentResult();
	
	if(bRet)
		window.location.href="../4orca/index.html";
}

function FinishGuide()
{
	let bRet=ResponseFilamentResult();
	
	if(bRet)	
	{
		var tSend={};
		tSend['sequence_id']=Math.round(new Date() / 1000);
		tSend['command']="user_guide_finish";
		tSend['data']={};
		tSend['data']['action']="finish";
		
		SendWXMessage( JSON.stringify(tSend) );	
	}
	//window.location.href="../6/index.html";
}
