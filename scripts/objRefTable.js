const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Behaviors.scrollto,
		C3.Behaviors.Platform,
		C3.Plugins.TiledBg,
		C3.Behaviors.solid,
		C3.Behaviors.Fade,
		C3.Plugins.Timeline,
		C3.Plugins.Keyboard,
		C3.Behaviors.Sin,
		C3.Plugins.Text,
		C3.Plugins.Sprite.Cnds.CompareY,
		C3.Plugins.System.Acts.RestartLayout,
		C3.Behaviors.Platform.Cnds.IsJumping,
		C3.Plugins.Sprite.Acts.SetAnim,
		C3.Behaviors.Platform.Cnds.IsOnFloor,
		C3.Plugins.System.Cnds.Every,
		C3.Behaviors.Fade.Acts.RestartFade
	];
};
self.C3_JsPropNameTable = [
	{鏡頭跟隨: 0},
	{平臺: 0},
	{精靈: 0},
	{平鋪圖: 0},
	{實體: 0},
	{固定雲: 0},
	{淡入淡出: 0},
	{精靈3: 0},
	{時間軸: 0},
	{鍵盤: 0},
	{正弦運動: 0},
	{左右雲: 0},
	{上下雲: 0},
	{精靈2: 0},
	{文本: 0}
];

self.InstanceType = {
	精靈: class extends self.ISpriteInstance {},
	平鋪圖: class extends self.ITiledBackgroundInstance {},
	固定雲: class extends self.ISpriteInstance {},
	精靈3: class extends self.ISpriteInstance {},
	時間軸: class extends self.IInstance {},
	鍵盤: class extends self.IInstance {},
	左右雲: class extends self.ISpriteInstance {},
	上下雲: class extends self.ISpriteInstance {},
	精靈2: class extends self.ISpriteInstance {},
	文本: class extends self.ITextInstance {}
}