// en | zh | picture | group | sentence | sentence zh
const WORDS=`apple|苹果|🍎|food|I eat an apple every day.|我每天吃一个苹果。
banana|香蕉|🍌|food|The banana is yellow.|香蕉是黄色的。
orange|橙子|🍊|food|This orange is sweet.|这个橙子很甜。
grapes|葡萄|🍇|food|She washes the grapes.|她在洗葡萄。
peach|桃子|🍑|food|The peach is soft.|这个桃子很软。
lemon|柠檬|🍋|food|I put lemon in my water.|我在水里放柠檬。
watermelon|西瓜|🍉|food|We share a watermelon.|我们一起吃西瓜。
corn|玉米|🌽|food|I would like some corn.|我想要一些玉米。
carrot|胡萝卜|🥕|food|Please cut the carrot.|请切一下胡萝卜。
potato|土豆|🥔|food|The potato is hot.|土豆很烫。
tomato|西红柿|🍅|food|I cook eggs with tomato.|我做西红柿炒鸡蛋。
garlic|大蒜|🧄|food|This dish needs garlic.|这道菜需要大蒜。
onion|洋葱|🧅|food|The onion makes me cry.|洋葱让我流眼泪。
mushroom|蘑菇|🍄|food|I put a mushroom in the soup.|我在汤里放了一个蘑菇。
rice|米饭|🍚|food|We eat rice for dinner.|我们晚饭吃米饭。
noodles|面条|🍜|food|These noodles are delicious.|这些面条很好吃。
dumpling|饺子|🥟|food|Try one more dumpling.|再尝一个饺子吧。
bread|面包|🍞|food|I buy bread in the morning.|我早上买面包。
egg|鸡蛋|🥚|food|I had an egg for breakfast.|我早饭吃了一个鸡蛋。
fish|鱼|🐟|food|The fish is very fresh.|这条鱼很新鲜。
shrimp|虾|🦐|food|How much is the shrimp?|虾多少钱？
milk|牛奶|🥛|food|Please buy some milk.|请买一些牛奶。
tea|茶|🍵|food|Would you like some tea?|你想喝茶吗？
salt|盐|🧂|food|The soup needs salt.|汤需要加盐。
cake|蛋糕|🎂|food|The cake is for your birthday.|蛋糕是给你过生日的。
key|钥匙|🔑|home|Where is my key?|我的钥匙在哪里？
door|门|🚪|home|Please close the door.|请关上门。
bed|床|🛏️|home|I make my bed.|我铺床。
chair|椅子|🪑|home|Please sit on the chair.|请坐在椅子上。
lamp|灯|💡|home|Turn on the lamp, please.|请开灯。
clock|钟|🕰️|home|The clock says three.|钟上是三点。
phone|电话|📱|home|My phone is ringing.|我的电话在响。
umbrella|雨伞|☂️|home|Take your umbrella today.|今天带上雨伞。
glasses|眼镜|👓|home|I need my glasses to read.|我看书需要眼镜。
scissors|剪刀|✂️|home|Be careful with the scissors.|用剪刀要小心。
spoon|勺子|🥄|home|I need a spoon for the soup.|我喝汤需要勺子。
soap|肥皂|🧼|home|Wash your hands with soap.|用肥皂洗手。
book|书|📖|home|This book is interesting.|这本书很有意思。
letter|信|✉️|home|I wrote a letter to my friend.|我给朋友写了一封信。
gift|礼物|🎁|home|Thank you for the gift.|谢谢你的礼物。
shoes|鞋子|👟|clothes|These shoes fit well.|这双鞋很合脚。
hat|帽子|👒|clothes|Wear a hat in the sun.|太阳下要戴帽子。
shirt|衬衫|👔|clothes|This shirt is clean.|这件衬衫是干净的。
dress|裙子|👗|clothes|What a beautiful dress!|多漂亮的裙子！
coat|外套|🧥|clothes|It is cold, so wear a coat.|天冷，穿上外套。
scarf|围巾|🧣|clothes|My scarf is warm.|我的围巾很暖和。
socks|袜子|🧦|clothes|I need dry socks.|我需要干袜子。
hand|手|✋|body|Give me your hand.|把手给我。
ear|耳朵|👂|body|My ear hurts.|我的耳朵疼。
nose|鼻子|👃|body|My nose is cold.|我的鼻子很冷。
tooth|牙齿|🦷|body|The dentist checks my tooth.|牙医检查我的牙齿。
foot|脚|🦶|body|My foot is sore.|我的脚很酸。
bus|公共汽车|🚌|travel|The bus is coming.|公共汽车来了。
car|汽车|🚗|travel|The car is parked outside.|汽车停在外面。
train|火车|🚂|travel|The train leaves at nine.|火车九点出发。
bicycle|自行车|🚲|travel|He rides a bicycle to work.|他骑自行车上班。
airplane|飞机|✈️|travel|The airplane is in the sky.|飞机在天上。
hospital|医院|🏥|travel|The hospital is on the left.|医院在左边。
bank|银行|🏦|travel|The bank opens at ten.|银行十点开门。
school|学校|🏫|travel|The children walk to school.|孩子们走路去学校。
cat|猫|🐱|nature|The cat is sleeping.|猫在睡觉。
dog|狗|🐶|nature|I walk the dog.|我遛狗。
bird|鸟|🐦|nature|A bird is singing.|一只鸟在唱歌。
chicken|鸡|🐔|nature|The chicken is in the yard.|鸡在院子里。
rabbit|兔子|🐰|nature|The rabbit runs fast.|兔子跑得很快。
horse|马|🐴|nature|The horse eats grass.|马吃草。
flower|花|🌸|nature|This flower smells nice.|这朵花很香。
tree|树|🌳|nature|We sit under the tree.|我们坐在树下。
sun|太阳|☀️|nature|The sun is bright today.|今天太阳很亮。
moon|月亮|🌙|nature|The moon is beautiful tonight.|今晚的月亮真美。
rain|雨|🌧️|nature|I can hear the rain.|我听得见雨声。
snow|雪|❄️|nature|The snow is white.|雪是白的。`.split('\n').map(l=>{const[en,zh,em,cat,s,sz]=l.split('|');return{en,zh,em,cat,s,sz}});
// the group sentence that needs the word hidden is made at run time
const IDIOMS=`一心一意|做事非常专心
一帆风顺|祝人做事顺利，出门平安
一石二鸟|做一件事，得到两样好处
独一无二|世上只有这一个
心想事成|过年祝福：愿望都能实现
心平气和|心里平静，不急不恼
万事如意|过年祝福：样样都合心意
天长地久|感情像天地一样长久
国色天香|原来形容牡丹花又美又香
热火朝天|大家干活，场面热闹
人山人海|人非常非常多
助人为乐|把帮助别人当作快乐
马到成功|祝人很快取得胜利
走马观花|匆匆忙忙，看得不仔细
龙马精神|祝老人身体健壮、有活力
花好月圆|花正开、月正满，常用来祝新婚
鸟语花香|春天有鸟叫，有香气
锦上添花|好上加好
春暖花开|天气变暖，花都开了
四季如春|昆明的气候，全年都暖和
妙手回春|称赞医生医术高明
山清水秀|形容风景优美
水落石出|事情的真相终于清楚了
水到渠成|条件成熟，事情自然成功
风和日丽|天气晴朗暖和
年年有余|过年吃鱼，取这个好意头
延年益寿|增加岁数，活得长久
开门见山|说话直截了当
愚公移山|老人带着子孙，每天挖土不停
大吉大利|过年祝福：非常吉祥顺利
守株待兔|农夫坐在树桩旁，等着猎物撞上来
画蛇添足|多此一举，反而坏了事
画龙点睛|最关键的一笔，让作品活起来
亡羊补牢|出了问题，赶快补救还不晚
井底之蛙|见识很少的小动物
对牛弹琴|说话不看对象，对方听不懂
生龙活虎|形容很有活力
虎头蛇尾|开头很好，后来就松懈了
五颜六色|颜色很多
五谷丰登|粮食大丰收
笑口常开|总是乐呵呵的
家喻户晓|每家每户都知道`.split('\n').map(l=>{const[w,c]=l.split('|');return{w,c}});
const PEOPLE=[['👵','王奶奶'],['👴','李爷爷'],['👩‍⚕️','陈医生'],['👨‍🍳','刘师傅'],['👩‍🏫','赵老师'],['👮‍♂️','孙警官'],['👨‍🌾','周大伯'],['👷‍♂️','吴师傅'],['👩‍💼','林经理'],['👧','小美'],['👦','小明'],['👨‍🎨','郑画家']];
const LIKES=['苹果','饺子','面条','茶','西瓜','花','鱼','猫','书','蛋糕','鸟','玉米'];
// prompt en | zh | starter en | starter zh
const TALK=`What did you like to eat when you were young?|你小时候喜欢吃什么？|When I was young, I liked to eat ...|我小时候喜欢吃……
Who taught you to cook?|是谁教你做饭的？|I learned to cook from ...|我是跟……学做饭的。
What was your street like when you were a child?|你小时候住的那条街是什么样的？|On my street, there was ...|我家那条街上有……
What game did you play as a child?|你小时候玩什么游戏？|My favorite game was ...|我最喜欢的游戏是……
What was your first job?|你的第一份工作是什么？|My first job was ...|我的第一份工作是……
Which season do you like best?|你最喜欢哪个季节？|I like ... because ...|我喜欢……,因为……
What song do you love?|你喜欢哪首歌？|I love the song ...|我喜欢的歌是……
How did your family celebrate New Year?|你们家以前怎么过年？|At New Year, my family ...|过年的时候，我们家……
Where would you like to travel?|你想去哪里旅行？|I would like to visit ...|我想去……
Tell me about a good friend.|说说你的一位好朋友。|My friend is ...|我的朋友是……
What made you laugh this week?|这个星期什么事让你笑了？|I laughed when ...|……的时候，我笑了。
What do you see outside the window now?|现在窗外能看到什么？|Outside, I can see ...|窗外我能看到……
What dish should everyone in the family learn?|家里每个人都该学会哪道菜？|Everyone should learn to make ...|每个人都该学会做……
What are you proud of?|你为什么事感到骄傲？|I am proud of ...|我为……感到骄傲。`.split('\n').map(l=>l.split('|'));
// Words chosen for a day. Add a line to DAILY, and any new word to VOCAB:
// word|Chinese|English meaning|sentence|sentence in Chinese
const DAILY={'2026-12-29':['ambiguous','radical','indoctrinate','synonym','dire']};
`ambiguous|模棱两可的|having more than one possible meaning|His answer was ambiguous, so I asked again.|他的回答模棱两可，所以我又问了一遍。
radical|彻底的，激进的|very big and complete, like a total change|Moving to a new country is a radical change.|搬到一个新的国家是彻底的改变。
indoctrinate|灌输思想|to make someone accept ideas without questioning them|Teach children to think. Do not indoctrinate them.|要教孩子思考，不要向他们灌输思想。
synonym|同义词|a word that means the same as another word|“Large” is a synonym for “big.”|“Large”是“big”的同义词。
dire|极其严重的|extremely serious or bad|After the flood, the town was in dire need of help.|洪水过后，这个镇急需帮助。`.split('\n').forEach(l=>{const[en,zh,def,s,sz]=l.split('|');WORDS.push({en,zh,def,s,sz,cat:'vocab'})});
