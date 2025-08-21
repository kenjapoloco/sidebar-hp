import React from 'react';
import HomeIcon from '@mui/icons-material/Home';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import MessageIcon from '@mui/icons-material/Message';
import TagFacesIcon from '@mui/icons-material/TagFaces';
import SettingsIcon from '@mui/icons-material/Settings';
import SupervisorAccountIcon from '@mui/icons-material/SupervisorAccount';

export const SidebarData = [
  {
    title: "ホーム",
    icon: <HomeIcon />,
    link: "/home",
  },
  {
    title: "メール",
    icon: <MessageIcon />,
    link: "/mail",
  },
  {
    title: "友達一覧",
    icon: <SupervisorAccountIcon />,
    link: "/friends",
  },
  {
    title: "友達追加",
    icon: <AddCircleIcon />,
    link: "/add-friends",
  },
  {
    title: "タイムライン",
    icon: <TagFacesIcon />,
    link: "/timeline",
  },
  {
    title: "詳細設定",
    icon: <SettingsIcon />,
    link: "/rocket",
  },
];

