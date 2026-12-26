# One last sentence for every story

26 December 2026, from Winner's side (round five, B5). The last page says who was converted. These lines tell a player what their own task was about. **They fit the eight stories as they are in the game** (`story_<name>_1` to `_3`, da68072).

- One line for whoever finished (`tale_<name>`), one for whoever did not (`tale_<name>_no`).
- The finished line closes the tale and leaves one thing open. The other one says what is still waiting there.
- Nobody is accused, nothing is explained, and nothing is said about the bolts or the closing gong.
- At most 90 characters in English and 30 in Chinese.

**My choice is version A everywhere.** It is the plainest and can be understood by somebody who has just been frightened.

## Finished

| Story | Version | English | Chinese |
| --- | --- | --- | --- |
| mirror | **A** | The mirror is empty now. You have not looked into one since. | 镜子空了。从那以后，你再没照过镜子。 |
| | B | You turned your back, and it stayed in the glass. Something did. | 你背过身，它留在了镜子里。总有什么留在了里面。 |
| | C | Nobody is left in the mirror. It took a while to find your own face, too. | 镜中再没有人影。你也找了很久，才找到自己的脸。 |
| mask | **A** | The empty robe is quiet. The mask is not where you left it. | 空戏服不再动了。可面具已不在你放下的地方。 |
| | B | The last act is over. Somebody in the front row clapped once. | 最后一折演完了。前排有人拍了一下手。 |
| | C | The actor has left the stage. Nobody saw him go through the door. | 戏子下了台。没有人看见他从哪扇门出去。 |
| shoe | **A** | You brought her shoe back. In the morning both of them were gone. | 你把她的鞋送了回去。天亮时，两只都不见了。 |
| | B | Her shoes stand side by side again, pointing at the door. | 她的鞋又成了一双，鞋尖朝着门外。 |
| | C | The rocking horse has stopped. The wet footprints lead only one way. | 木马停了。湿脚印只有去的，没有回来的。 |
| comb | **A** | She looked back at you from the mirror. Then she went on combing. | 她在镜子里看了你一眼，又接着梳头。 |
| | B | You laid the comb down. The hair in it was still wet. | 你放下木梳。齿间的头发还是湿的。 |
| | C | She rang three times, and at last somebody came. It was you. | 她摇了三次铃，终于有人来了。来的是你。 |
| seal | **A** | The clock is quiet. Somebody in the old master's bed is not asleep. | 钟不响了。老爷床上的那个人，并没有睡着。 |
| | B | The seal lies beside his bed again. Its red paste is still fresh. | 印放回了老爷床边。印泥还是新的。 |
| | C | You did not wake him. He had been listening to you all night. | 你没有吵醒他。他听了你一整夜。 |
| flute | **A** | You struck three notes on the stone. The flute answered with a fourth. | 你敲了三声石磬。笛子应了第四声。 |
| | B | The tune is finished. Now and then somebody hums it on the way home. | 曲子吹完了。回去的路上，有人轻轻哼着它。 |
| | C | The flute player got an answer at last, and stopped asking. | 吹笛的人等到了回音，再也没有吹过。 |
| letter | **A** | You counted again, as the letter asked. You never told anybody the number. | 你照信上说的又数了一遍。那个数，你没告诉任何人。 |
| | B | There was no name on the stone. There was room for one. | 碑上没有名字。空着的地方，刚好够写一个。 |
| | C | The letter has been read at last. The one who wrote it was right. | 信终于有人读了。写信的人没有数错。 |
| fan | **A** | You knocked to end the tale. Something inside knocked to begin the next. | 你叩棺收了尾。里面有人又叩了一声，开了下一回。 |
| | B | The fan is closed. The tale had one listener more than you saw. | 折扇合上了。听书的人，比你看见的多一个。 |
| | C | The storyteller bows and folds the fan. You are in the next tale. | 说书人合扇一拜。下一回书里，有你。 |

## Not finished

| Story | English | Chinese |
| --- | --- | --- |
| mirror | Somebody is still in the mirror, looking at the place where you stood. | 镜子里还有人，望着你站过的地方。 |
| mask | The drum has called the actor. He is still waiting to go on. | 鼓声唤过戏子了。他还在幕后等着上场。 |
| shoe | One shoe still stands there. She is walking about without it. | 那只绣花鞋还在原处。她还少穿着一只，走来走去。 |
| comb | Her hair is only half combed. She is still sitting at the mirror. | 她的头发只梳了一半，人还坐在镜前。 |
| seal | The clock has stopped and goes on ticking. Nobody has told the old master. | 停了的钟还在走声。没人去告诉老爷。 |
| flute | Somebody is still playing in the rock, and waiting for an answer. | 假山里还有人在吹笛，等着谁应一声。 |
| letter | The letter is still not sent, and nobody has counted again. | 信还是没有寄出，也没有人再数一遍。 |
| fan | The fan lies open at the last picture. Nobody has heard how it ends. | 折扇停在最后一幅画上。没人听过结局。 |

## For the game

- **Where:** on the last page under the player's own line, before the list of what really happened. Only on their own phone, and also for a converted player.
- A story counts as finished when all three parts are done (`result.ready`).
- `test-words.js` wants the same holes in both languages. There are none here.
- **One to look at:** letter A says "the number" and never which. It should stay like that.
