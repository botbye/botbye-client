type TGetTokenOptions = {
    clickTag?: string;
};
type TChallengesRunner = (options?: TGetTokenOptions) => PromiseLike<string>;
type TPhishingInitOptions = {
    api?: string;
    clientKey: string;
};
type TPhishingCatcherGetterOptions = {
    url?: string;
    id?: string;
    type?: "PNG" | "OBJECT";
    skipExecution?: boolean;
};
type TPhishingCatcherGetter = (options?: TPhishingCatcherGetterOptions) => HTMLElement;
type TPhishingApi = {
    getCatcher: TPhishingCatcherGetter;
};
type TPhishingInit = (options: TPhishingInitOptions) => PromiseLike<TPhishingApi>;
type TInitChallengesOptions = {
    api?: string;
    clientKey: string;
    withoutSessions?: boolean;
    withoutReload?: boolean;
    withoutRemoteStorage?: boolean;
};
type TSetUserId = (userId: string) => void;
type TCaptchaOptions = {
    version: "v1";
    url?: string;
    element: HTMLElement;
    onCaptchaSolve?: (token: string) => void;
    theme?: string;
    isVertical?: boolean;
};
type TCaptchaManager = {
    dispose: () => void;
    promise: PromiseLike<string>;
};
type TCaptchaRunner = (options: TCaptchaOptions) => TCaptchaManager;
type TFactoryResponse = {
    initChallenges: (options: TInitChallengesOptions) => PromiseLike<TChallengesRunner>;
    runChallenge: TChallengesRunner;
    setUserId: TSetUserId;
    initPhishing: TPhishingInit;
    runCaptcha: TCaptchaRunner;
};
declare const factory: (api?: string) => TFactoryResponse;
declare const { initChallenges, runChallenge, setUserId, initPhishing, runCaptcha }: TFactoryResponse;
export { initChallenges, runChallenge, setUserId, factory, initPhishing, runCaptcha, type TGetTokenOptions, type TChallengesRunner, type TInitChallengesOptions, type TSetUserId, type TFactoryResponse, type TCaptchaOptions, type TCaptchaManager, type TCaptchaRunner, };
