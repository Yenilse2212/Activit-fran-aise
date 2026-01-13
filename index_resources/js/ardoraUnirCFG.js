//Creado con Ardora - www.webardora.net
//bajo licencia Attribution-NonCommercial-NoDerivatives 4.0 International (CC BY-NC-ND 4.0)
//para otros usos contacte con el autor
var timeAct=30; timeIni=30; timeBon=0;
var successes=0; successesMax=11; attempts=0; attemptsMax=3;
var score=0; scoreMax=2; scoreInc=2; scoreDec=-2
var typeGame=0;
var tiTime=false;
var tiTimeType=0;
var tiButtonTime=true;
var textButtonTime="Comenzar";
var tiSuccesses=false;
var tiAttempts=false;
var tiScore=false;
var startTime;
var colorBack="#FFFDFD"; colorButton="#91962F"; colorText="#000000"; colorSele="#FF8000";colorLeave="#000000";
var goURLNext=false; goURLRepeat=false;tiAval=false;
var scoOk=0; scoWrong=0; scoOkDo=0; scoWrongDo=0; scoMessage=""; scoPtos=10;
var fMenssage="Verdana, Geneva, sans-serif";
var fActi="Verdana, Geneva, sans-serif";
var fEnun="Verdana, Geneva, sans-serif";
var timeOnMessage=5; messageOk="Muchas Felicidades "; messageTime="30"; messageError="Vuelva a intentarlo"; messageErrorG="Vuelva a intentarlo"; messageAttempts="3"; isShowMessage=false;
var urlOk=""; urlTime=""; urlError=""; urlAttempts="";
var goURLOk="_blank"; goURLTime="_blank"; goURLAttempts="_blank"; goURLError="_blank"; 
borderOk="#008000"; borderTime="#FF0000";borderError="#FF0000"; borderAttempts="#FF0000";
var wordsGame="aW5kZXg="; wordsStr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
function giveZindex(typeElement){var valueZindex=0; capas=document.getElementsByTagName(typeElement);
for (i=0;i<capas.length;i++){if (parseInt($(capas[i]).css("z-index"),10)>valueZindex){valueZindex=parseInt($(capas[i]).css("z-index"),10);}}return valueZindex;}
var joinPar=[["Qm9uam91cg==", "SG9sYQ=="],["Qm9uc29pcg==", "QnVlbmFzIHRhcmRlcyAvIEJ1ZW5hcyBub2NoZXM="],["U2FsdXQ=", "SG9sYSAoaW5mb3JtYWwp"],["Q291Y291", "SG9sYSAobXV5IGluZm9ybWFsKQ=="],["QWxsw7Q=", "SG9sYSAocG9yIHRlbMOpZm9ubyk="],["QmllbnZlbnVl", "QmllbnZlbmlkbw=="],["Q29tbWVudCDDp2EgdmEgPw==", "wr9Dw7NtbyBlc3TDoXM/"],["RW5jaGFudMOpKGUp", "RW5jYW50YWRvKGEp"],["w4AgYmllbnTDtHQ=", "SGFzdGEgcHJvbnRv"],["QXUgcmV2b2ly", "QWRpw7Nz"],["QXUgcmV2b2ly", "QWRpw7Nz"]];
var c=[[7,4],[7,29],[5,15],[6,19],[4,19],[9,10],[15,12],[11,12],[9,12],[9,5],[9,5]];
var con1=["Bonjour","Bonsoir","Salut","Coucou","Allô","Bienvenue","Comment ça va ?","Enchanté(e)","À bientôt","Au revoir"];
var con2=["¿Cómo estás?","Bienvenido","Hasta pronto","Adiós","Hola (por teléfono)","Buenas tardes / Buenas noches","Hola","Encantado(a)","Hola (informal)","Hola (muy informal)"];
var sel1=""; join1=[]; join2=[];
