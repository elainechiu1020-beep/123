const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.List,
		C3.Plugins.Sprite,
		C3.Plugins.List.Cnds.OnSelectionChanged,
		C3.Plugins.Sprite.Acts.SetAnimFrame,
		C3.Plugins.List.Exps.SelectedIndex
	];
};
self.C3_JsPropNameTable = [
	{MissionList: 0},
	{精靈: 0}
];

self.InstanceType = {
	MissionList: class extends self.IListInstance {},
	精靈: class extends self.ISpriteInstance {}
}